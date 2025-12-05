import { PALETTE } from "../constants";
import { isStationModalVisibleAtom, selectedStationAtom, store } from "../store";

export default function makeStation(k, parent, posVec2, stationData) {
    const container = parent.add([
        k.pos(posVec2),
        k.anchor("center"),
        k.opacity(0),
    ]);

    // Label background (dark transparent rectangle) - taller for two lines
    const labelText = stationData.label || stationData.name;
    const labelWidth = 280;
    const labelBg = container.add([
        k.rect(labelWidth, 80, { radius: 10 }),
        k.pos(0, -180),
        k.anchor("center"),
        k.color(0, 0, 0),
        k.opacity(0.4),
    ]);

    // Station name label on top (yellow color) - with width for wrapping
    const label = container.add([
        k.text(labelText, {
            font: "ibm-bold",
            size: 26,
            width: 260,
            align: "center",
        }),
        k.pos(0, -180),
        k.anchor("center"),
        k.color(255, 220, 50),
        k.opacity(1),
    ]);

    // Station sprite image with interaction
    const stationImage = container.add([
        k.sprite(stationData.sprite),
        k.pos(0, 30),
        k.anchor("center"),
        k.scale(0.3),
        k.area(),
        k.opacity(1),
        "station",
        {
            stationName: stationData.name,
            stationType: stationData.type,
        }
    ]);

    // Player collision - open modal
    stationImage.onCollide("player", () => {
        store.set(selectedStationAtom, {
            name: stationData.name,
            type: stationData.type,
            content: stationData.description,
        });
        store.set(isStationModalVisibleAtom, true);
    });

    return container;
}
