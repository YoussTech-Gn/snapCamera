import FilePermissions from "@/components/FilePermissions";
import { usePermissions } from "expo-media-library";

export default function Folder() {
  const [folderPer, requestFolderPer] = usePermissions();

  const allowFolder = async () => {
    const res = await requestFolderPer();
    if (!res.granted) {
      alert("Error: Folder access is required.");
      return false;
    }
    return true;
  };

  return (
    <FilePermissions
      requreFunction={allowFolder}
      animationPaht="Open Folder.json"
      content="Please provide us access to your folder so we can continue."
      title="Folder"
    />
  );
}
