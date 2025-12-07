import { DimensionValue } from "react-native";
import { TMDBGenres } from ".";

interface ICardMoviesProps {
  image: string;
  styleCard?: {
    width?: DimensionValue;
    height?: DimensionValue;
    withGradientBg?: boolean;
    touchable?: boolean;
  };
  inlineCaption?: {
    title: string;
    dataGenres: TMDBGenres[];
  };
}

export type { ICardMoviesProps };
