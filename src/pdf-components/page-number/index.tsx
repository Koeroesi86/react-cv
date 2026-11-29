import React from "react";
import { Text } from "@react-pdf/renderer";
import PropTypes from "prop-types";

export interface PageNumberComponentProps {
  color: string;
  size: number;
}

/** Footer repeated on every page, so the content can flow over as many pages as it needs. */
function PageNumber({ color, size }: PageNumberComponentProps) {
  return (
    <Text
      fixed
      style={{ position: "absolute", left: 40, right: 50, bottom: 14, textAlign: "right", color, fontSize: size }}
      render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
    />
  );
}

PageNumber.propTypes = {
  color: PropTypes.string.isRequired,
  size: PropTypes.number.isRequired,
};

export default PageNumber;
