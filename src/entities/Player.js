import { DIAGONAL_FACTOR } from "../constants";
import {
  isEmailModalVisibleAtom,
  isProjectModalVisibleAtom,
  isSocialModalVisibleAtom,
  isStationModalVisibleAtom,
  store,
} from "../store";

export default function makePlayer(k, posVec2, speed) {
  const player = k.add([
    k.sprite("player", { anim: "walk-down" }),
    k.scale(8),
    k.anchor("center"),
    k.area({ shape: new k.Rect(k.vec2(0), 5, 10) }),
    k.body(),
    k.pos(posVec2),
    "player",
    {
      direction: k.vec2(0, 0),
      directionName: "walk-down",
    },
  ]);

  let isMouseDown = false;
  const game = document.getElementById("game");
  game.addEventListener("focusout", () => {
    isMouseDown = false;
  });
  game.addEventListener("mousedown", () => {
    isMouseDown = true;
  });

  game.addEventListener("mouseup", () => {
    isMouseDown = false;
  });

  game.addEventListener("touchstart", () => {
    isMouseDown = true;
  });

  game.addEventListener("touchend", () => {
    isMouseDown = false;
  });

  player.onUpdate(() => {
    if (!k.camPos().eq(player.pos)) {
      k.tween(
        k.camPos(),
        player.pos,
        0.2,
        (newPos) => k.camPos(newPos),
        k.easings.linear
      );
    }

    if (
      store.get(isSocialModalVisibleAtom) ||
      store.get(isEmailModalVisibleAtom) ||
      store.get(isProjectModalVisibleAtom) ||
      store.get(isStationModalVisibleAtom)
    )
      return;

    player.direction = k.vec2(0, 0);
    const worldMousePos = k.toWorld(k.mousePos());

    if (isMouseDown) {
      player.direction = worldMousePos.sub(player.pos).unit();
    }

    if (
      player.direction.eq(k.vec2(0, 0)) &&
      !player.getCurAnim().name.includes("idle")
    ) {
      player.play(`${player.directionName}-idle`);
      return;
    }

    if (
      player.direction.x > 0 &&
      player.direction.y > -0.5 &&
      player.direction.y < 0.5
    ) {
      player.directionName = "walk-right";
    }

    if (
      player.direction.x < 0 &&
      player.direction.y > -0.5 &&
      player.direction.y < 0.5
    )
      player.directionName = "walk-left";

    if (player.direction.x < 0 && player.direction.y < -0.8)
      player.directionName = "walk-up";

    if (player.direction.x < 0 && player.direction.y > 0.8)
      player.directionName = "walk-down";

    if (
      player.direction.x < 0 &&
      player.direction.y > -0.8 &&
      player.direction.y < -0.5
    )
      player.directionName = "walk-left-up";

    if (
      player.direction.x < 0 &&
      player.direction.y > 0.5 &&
      player.direction.y < 0.8
    )
      player.directionName = "walk-left-down";

    if (
      player.direction.x > 0 &&
      player.direction.y < -0.5 &&
      player.direction.y > -0.8
    )
      player.directionName = "walk-right-up";

    if (
      player.direction.x > 0 &&
      player.direction.y > 0.5 &&
      player.direction.y < 0.8
    )
      player.directionName = "walk-right-down";

    if (player.getCurAnim().name !== player.directionName) {
      player.play(player.directionName);
    }

    // Boundary constraint - prevent player from going too far from center
    const maxDistance = 2500; // Maximum distance from center
    const centerPos = k.center();
    const distanceFromCenter = player.pos.dist(centerPos);

    // Calculate next position
    let moveVector;
    if (player.direction.x && player.direction.y) {
      moveVector = player.direction.scale(DIAGONAL_FACTOR * speed);
    } else {
      moveVector = player.direction.scale(speed);
    }

    const nextPos = player.pos.add(moveVector);
    const nextDistance = nextPos.dist(centerPos);

    // Only allow movement if it doesn't exceed the boundary
    if (nextDistance <= maxDistance) {
      player.move(moveVector);
    } else {
      // Allow movement parallel to the boundary but not away from center
      const directionToCenter = centerPos.sub(player.pos).unit();
      const dotProduct = moveVector.dot(directionToCenter);

      // If moving towards center or parallel, allow movement
      if (dotProduct > 0) {
        player.move(moveVector);
      }
    }
  });

  return player;
}
