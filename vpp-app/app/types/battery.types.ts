export type Battery = {
    capacityKwh: number;
    powerLimitKw: number;
    roundTripEfficiency: number;
    initialSoc: number;
};

export type Strategy = {
    chargeBelow: number;
    dischargeAbove: number;
};
