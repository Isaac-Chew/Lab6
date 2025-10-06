import { useRef, useContext } from "react";
import { TextField, Button, Stack } from "@mui/material";
import { AppContext } from "../contexts/AppContext.jsx";

export default function Section() {
  const inputRef = useRef(null);
  const { setName } = useContext(AppContext);

  const handleClick = () => {
    const val = inputRef.current?.value?.trim() || "";
    setName(val);
  };

return (
  <div className="rename-row">
    <TextField inputRef={inputRef} label="Enter your name" variant="outlined" sx={{backgroundColor: '#ffffff'}}/>
    <Button variant="contained" onClick={handleClick}>Rename Site</Button>
  </div>
);
}