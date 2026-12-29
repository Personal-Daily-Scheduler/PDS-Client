import React, { useEffect, useRef } from "react";
import styled from "styled-components";

import { Picker } from "emoji-mart";
import data from "@emoji-mart/data";

function EmojiPicker({ onEmojiSelect, showEmojiPicker }) {
  const containerRef = useRef(null);
  const onEmojiSelectRef = useRef(onEmojiSelect);

  useEffect(() => {
    onEmojiSelectRef.current = onEmojiSelect;
  }, [onEmojiSelect]);

  useEffect(() => {
    if (!showEmojiPicker) {
      return undefined;
    }

    const container = containerRef.current;
    const picker = new Picker({
      data,
      onEmojiSelect: (emoji) => onEmojiSelectRef.current(emoji),
    });

    container.appendChild(picker);

    return () => {
      container.replaceChildren();
    };
  }, [showEmojiPicker]);

  return showEmojiPicker && <EmojiPickerContainer ref={containerRef} />;
}

const EmojiPickerContainer = styled.div`
  position: absolute;
  top: 40px;
  right: 0;
  z-index: 1;
`;

export default EmojiPicker;
