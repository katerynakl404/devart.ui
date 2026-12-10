---
'@devart/ui-react': patch
---

DropdownMenuSeparator runs edge to edge: auto width under its -mx-1 pull, in place of Separator's w-full, which left it flush on the left and 8px short on the right.
