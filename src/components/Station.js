import { PALETTE } from "../constants";
import { isStationModalVisibleAtom, selectedStationAtom, store } from "../store";

export default function makeStation(k, parent, posVec2, stationData) {
    const container = parent.add([
        k.pos(posVec2),
        k.anchor("center"),
        k.opacity(0),
    ]);

    // Station sprite image with interaction
    const stationImage = container.add([
        k.sprite(stationData.sprite),
        k.pos(0, 0),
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
