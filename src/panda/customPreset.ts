import { definePreset, defineLayerStyles } from "@pandacss/dev";
import pandaPreset from "@pandacss/dev/presets";
import { conditions } from "./utilities/conditions";
import { utilities } from "./utilities/utilities";
import { theme } from "./theme";
import { globalCss } from "./theme/globalCss";

export const customPreset = definePreset({
    name: "custom",
    presets: [pandaPreset],
    globalCss: globalCss,
    conditions,
    utilities,
    theme,
})
