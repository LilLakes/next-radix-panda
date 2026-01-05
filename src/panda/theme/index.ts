import { defineLayerStyles } from "@pandacss/dev";
import { tokens } from "./tokens";
import { semanticTokens } from "./semanticTokens";
import { breakpoints } from "./breakpoints";
import { textStyles } from "./textStyles";
import { layerStyles } from "./layerStyles";
import { keyframes } from "./keyframes";
import { ExtendableTheme } from "@pandacss/types";

export const theme: ExtendableTheme = {
    extend: {
        tokens,
        semanticTokens,
        breakpoints,
        textStyles,
        layerStyles: defineLayerStyles(layerStyles),
        keyframes
    }
}