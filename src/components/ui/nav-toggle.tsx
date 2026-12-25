import { FaBars } from "react-icons/fa6";

interface NavToggleButtonProps {
  onPress: () => void;
}

export default function NavToggleButton(props: NavToggleButtonProps) {
  return (
    <button
      type="button"
      onClick={props.onPress}
      aria-label="Toggle navigation menu"
      className="flex h-full w-full cursor-pointer flex-col items-center justify-between p-1 text-[2rem] text-white"
      data-toggle="app-header"
    >
      <FaBars aria-hidden="true" />
    </button>
  );
}
