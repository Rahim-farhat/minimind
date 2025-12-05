import { opacityTrickleDown } from "../utils";
import { PALETTE } from "../constants";

export default function makeBigTechLogo(k, parent, posVec2, logoName, displayName, onPushedAway) {
    const circleRadius = 150;

    // Create a container for the logo and its elements
    const container = parent.add([
        k.pos(posVec2),
        k.anchor("center"),
        k.area({ shape: new k.Rect(k.vec2(-circleRadius, -circleRadius), circleRadius * 2, circleRadius * 2 + 200) }),
        k.body({ drag: 1 }),
        k.z(10),
        "big-tech-logo",
        {
            direction: k.vec2(0, 0),
            isPushedAway: false,
            centerPos: posVec2.clone(),
        }
    ]);

    // White circle background
    const circle = container.add([
        k.circle(circleRadius),
        k.color(240, 128, 128),
        k.pos(0, 0),
        k.anchor("center"),
        k.z(-1),
    ]);

    // Logo sprite
    const icon = container.add([
        k.sprite(logoName),
        k.pos(0, 0),
        k.anchor("center"),
        k.scale(0.4),
    ]);

    // Text label below the circle
    const label = container.add([
        k.text(displayName, {
            font: "ibm-bold",
            size: 50,
        }),
        k.pos(0, circleRadius + 50),
        k.anchor("center"),
        k.color(k.Color.fromHex(PALETTE.color1)),
    ]);

    const minDistance = 1000; // Minimum distance from center to be considered "pushed away"

    container.onCollide("player", (player) => {
        container.applyImpulse(player.direction.scale(1500));
        container.direction = player.direction;
    });

    container.onUpdate(() => {
        if (!container.isPushedAway) {
            const distanceFromCenter = container.pos.dist(container.centerPos);
            if (distanceFromCenter > minDistance) {
                container.isPushedAway = true;
                if (onPushedAway) {
                    onPushedAway();
                }
            }
        }
    });

    return container;
}
