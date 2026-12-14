export type Album = {
  id: string;
  name: string;
  description: string;
  folderId: string | null; // null = not in any folder (library root)
};
