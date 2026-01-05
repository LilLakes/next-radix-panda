import { defineTokens } from "@pandacss/dev";
import { colors } from "./colors";
import { fonts } from "./fonts";
import { lineHeights } from "./lineHeights";
import { borders } from "./borders";
import { zIndex } from "./zIndex";
import { sizes } from "./sizes";
import { fontWeights } from "./fontWeights";
import { letterSpacings } from "./letterSpacings";
import { fontSizes } from "./fontSizes";
import { durations } from "./durations";
import { easings } from "./easings";

export const tokens = defineTokens({
    colors,
    fonts,
    lineHeights,
    borders,
    zIndex,
    sizes,
    fontWeights,
    letterSpacings,
    fontSizes,
    durations,
    easings
});
