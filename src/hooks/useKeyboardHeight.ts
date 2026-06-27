import { useEffect, useState } from "react";
import { Keyboard, KeyboardEvent } from "react-native";

export function useKeyboardHeight(): number {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const onShow = (e: KeyboardEvent) =>
      setHeight((prev) => Math.max(prev, e.endCoordinates.height));
    const onHide = () => setHeight(0);

    const show = Keyboard.addListener("keyboardDidShow", onShow);
    const hide = Keyboard.addListener("keyboardDidHide", onHide);
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  return height;
}
