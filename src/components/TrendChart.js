import React, { useCallback, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useDerivedValue, useSharedValue } from 'react-native-reanimated';
import {
    CartesianChart,
    Line,
    Scatter,
    useChartPressState,
} from 'victory-native';
import colors from '../styles/colors';
import {
    Circle,
    Text as SkiaText,
    DashPathEffect,
    useFont,
    Group,
    RoundedRect,
    Line as SkiaLine,
} from '@shopify/react-native-skia';

const TOOLTIP_WIDTH = 52;
const TOOLTIP_HEIGHT = 20;
const TOOLTIP_OFFSET_Y = 36;
const TOP_THRESHOLD = 55;
const TOOLTIP_PADDING = 4;

const TrendChart = ({ history }) => {
    const chartWidth = useSharedValue(250);
    const handleChartLayout = useCallback(
        e => {
            chartWidth.value = e.nativeEvent.layout.width;
        },
        [chartWidth],
    );

    const font = useFont(
        require('../assets/fonts/RobotoMono-VariableFont_wght.ttf'),
        11,
    );

    const { state: pressState, isActive } = useChartPressState({
        x: 0,
        y: { y: 0 },
    });

    const tooltipText = useDerivedValue(() => {
        'worklet';
        const val = pressState.y.y.value.value;
        return typeof val === 'number' ? val.toFixed(2) : '0.00';
    });

    const tooltipX = useDerivedValue(() => {
        'worklet';
        const cx = pressState.x.position.value;
        const x = cx - TOOLTIP_WIDTH / 2;
        const minX = 8 + TOOLTIP_PADDING;
        const maxX = chartWidth.value - 8 - TOOLTIP_WIDTH - TOOLTIP_PADDING;
        return Math.max(minX, Math.min(x, maxX));
    });

    const tooltipY = useDerivedValue(() => {
        'worklet';
        const py = pressState.y.y.position.value;
        return py < TOP_THRESHOLD ? py + 12 : py - TOOLTIP_OFFSET_Y;
    });

    const tooltipTextX = useDerivedValue(() => {
        'worklet';
        const cx = pressState.x.position.value;
        const idealX = cx - TOOLTIP_WIDTH / 2 + 10;
        const minX = 8 + TOOLTIP_PADDING + 10;
        const maxX =
            chartWidth.value - 8 - TOOLTIP_WIDTH - TOOLTIP_PADDING + 10;
        return Math.max(minX, Math.min(idealX, maxX));
    });

    const tooltipTextY = useDerivedValue(() => {
        'worklet';
        const py = pressState.y.y.position.value;
        return py < TOP_THRESHOLD ? py + 12 + 14 : py - TOOLTIP_OFFSET_Y + 14;
    });

    const lineP1 = useDerivedValue(() => {
        'worklet';
        const py = pressState.y.y.position.value;
        const isAbove = py >= TOP_THRESHOLD;
        return {
            x: pressState.x.position.value,
            y: isAbove ? py - TOOLTIP_OFFSET_Y + TOOLTIP_HEIGHT : py + 6,
        };
    });

    const lineP2 = useDerivedValue(() => {
        'worklet';
        const py = pressState.y.y.position.value;
        const isAbove = py >= TOP_THRESHOLD;
        return {
            x: pressState.x.position.value,
            y: isAbove ? py : py + 12,
        };
    });

    const data = useMemo(() => {
        if (!history || history.length === 0) return [];

        return [...history]
            .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
            .map((item, index) => ({
                x: index + 1,
                y: Number(item.result),
                label: new Date(item.timestamp).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                }),
            }))
            .filter(p => Number.isFinite(p.y));
    }, [history]);

    const { yDomain, yAxisTicks, formatYLabel } = useMemo(() => {
        const yValues = data.map(point => point.y);
        const minY = Math.min(...yValues);
        const maxY = Math.max(...yValues);
        const dataRange = maxY - minY;

        let yMin;
        let yMax;
        if (dataRange === 0 || !Number.isFinite(dataRange)) {
            const singleVal = minY || 0;
            const pad = Math.abs(singleVal) * 0.1 || 0.1;
            yMin = singleVal - pad;
            yMax = singleVal + pad;
        } else {
            const padding = dataRange * 0.05;
            yMin = minY - padding;
            yMax = maxY + padding;
        }

        const range = yMax - yMin || 1;
        const rawStep = Math.max(range / 4, 1e-10);
        const magnitude =
            rawStep > 0 ? 10 ** Math.floor(Math.log10(rawStep)) : 1;
        const norm = rawStep / magnitude;
        const niceNorm = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10;
        const niceStep = magnitude * niceNorm;

        const niceMin = Math.floor(yMin / niceStep) * niceStep;
        const niceMax = Math.ceil(yMax / niceStep) * niceStep;
        const domainMin = Math.min(niceMin, minY);
        const domainMax = Math.max(niceMax, maxY);

        const ticks = [];
        for (let v = niceMin; v <= niceMax + 1e-12; v += niceStep) {
            if (ticks.length < 6) ticks.push(v);
        }
        if (ticks.length < 2) ticks.push(niceMax);
        ticks.reverse();

        const formatValue = val => {
            const abs = Math.abs(val);
            if (abs >= 1000)
                return val.toLocaleString(undefined, {
                    maximumFractionDigits: 0,
                });
            if (abs >= 10)
                return val.toLocaleString(undefined, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                });
            if (abs >= 1)
                return val.toLocaleString(undefined, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 2,
                });
            if (abs >= 0.01)
                return val.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                });
            return val.toFixed(4);
        };

        return {
            yAxisTicks: ticks,
            formatYLabel: formatValue,
            yDomain: [domainMin, domainMax],
        };
    }, [data]);

    const xAxisLabels = useMemo(() => {
        if (data.length <= 5) {
            return data;
        }

        const lastIndex = data.length - 1;
        const labelCount = 5;
        const step = lastIndex / (labelCount - 1);

        const indices = [];
        for (let i = 0; i < labelCount; i += 1) {
            let idx = Math.round(i * step);

            if (i === 0) idx = 0;
            if (i === labelCount - 1) idx = lastIndex;

            if (indices[indices.length - 1] !== idx) {
                indices.push(idx);
            }
        }

        return indices.map(i => data[i]);
    }, [data]);

    const minX = data[0].x;
    const maxX = data[data.length - 1].x;
    const xMinWithPadding = minX - 0.5;
    const xMaxWithPadding = maxX + 0.5;

    if (data.length < 1) {
        return null;
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Conversion Trend</Text>
            <View style={styles.chartWrapper}>
                <View style={styles.yAxisLabels}>
                    {yAxisTicks.map((value, index) => (
                        <Text
                            key={`${value}-${index}`}
                            style={styles.yAxisLabelText}
                            numberOfLines={1}
                            adjustsFontSizeToFit
                        >
                            {formatYLabel(value)}
                        </Text>
                    ))}
                </View>

                <View style={styles.chartInner}>
                    <View
                        style={styles.chartCanvas}
                        onLayout={handleChartLayout}
                    >
                        <CartesianChart
                            data={data}
                            xKey="x"
                            yKeys={['y']}
                            padding={{
                                top: 16,
                                bottom: 16,
                                left: 8,
                                right: 8,
                            }}
                            domain={{
                                x: [xMinWithPadding, xMaxWithPadding],
                                y: yDomain,
                            }}
                            chartPressState={pressState}
                            xAxis={{
                                labelColor: colors.text.secondary,
                                tickCount: 10,
                                linePathEffect: (
                                    <DashPathEffect intervals={[4, 4]} />
                                ),
                                formatXLabel: ts => {
                                    const d = new Date(ts);
                                    return d.toLocaleTimeString([], {
                                        hour: '2-digit',
                                        minute: '2-digit',
                                    });
                                },
                            }}
                            yAxis={[
                                {
                                    labelColor: colors.text.primary,
                                    tickCount: 5,
                                    formatYLabel: formatYLabel,
                                    linePathEffect: (
                                        <DashPathEffect intervals={[4, 4]} />
                                    ),
                                },
                            ]}
                        >
                            {({ points }) => (
                                <>
                                    <Line
                                        points={points.y}
                                        color={colors.primary.main}
                                        strokeWidth={2}
                                        connectMissingData={true}
                                    />
                                    <Scatter
                                        points={points.y}
                                        radius={4}
                                        color={colors.blue.cobalt}
                                        strokeWidth={1}
                                        stroke={colors.base.white}
                                    />
                                    {isActive && (
                                        <Group clip={false}>
                                            <SkiaLine
                                                p1={lineP1}
                                                p2={lineP2}
                                                color={colors.primary.main}
                                                strokeWidth={1.5}
                                                style="stroke"
                                            />
                                            <Circle
                                                cx={pressState.x.position}
                                                cy={pressState.y.y.position}
                                                r={6}
                                                color={colors.primary.main}
                                            />
                                            <RoundedRect
                                                x={tooltipX}
                                                y={tooltipY}
                                                width={TOOLTIP_WIDTH}
                                                height={TOOLTIP_HEIGHT}
                                                r={6}
                                                color={colors.base.white}
                                            />
                                            {font && (
                                                <SkiaText
                                                    x={tooltipTextX}
                                                    y={tooltipTextY}
                                                    text={tooltipText}
                                                    font={font}
                                                    color={colors.text.primary}
                                                    size={11}
                                                />
                                            )}
                                        </Group>
                                    )}
                                </>
                            )}
                        </CartesianChart>
                    </View>

                    <View style={styles.xAxisLabelsRow}>
                        {xAxisLabels.map(point => (
                            <Text
                                key={point.x}
                                style={styles.xAxisLabelText}
                                numberOfLines={1}
                            >
                                {point.label}
                            </Text>
                        ))}
                    </View>
                </View>
            </View>
        </View>
    );
};

export default TrendChart;

const styles = StyleSheet.create({
    container: {
        borderRadius: 16,
        paddingHorizontal: 12,
        paddingTop: 12,
        paddingBottom: 4,
        marginBottom: 16,
        backgroundColor: colors.blue[50],
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: colors.border.light,
    },
    chartWrapper: {
        flexDirection: 'row',
        height: 220,
    },
    title: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.primary,
        marginBottom: 6,
        paddingHorizontal: 4,
    },
    chartInner: {
        flex: 1,
    },
    chartCanvas: {
        flex: 1,
    },
    yAxisLabels: {
        width: 52,
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        paddingVertical: 12,
        paddingRight: 6,
    },
    yAxisLabelText: {
        fontSize: 11,
        fontWeight: '500',
        color: colors.text.primary,
        letterSpacing: 0.2,
    },
    xAxisLabelsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 4,
        paddingHorizontal: 8,
    },
    xAxisLabelText: {
        fontSize: 10,
        color: colors.text.secondary,
    },
});
