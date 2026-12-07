---
'@devart/ui-react': minor
---

`Select` and `TextArea` take `labelHint`, the ⓘ `InputGroup` already had.

A form that needed the mark beside those two built it: five labels in LinkAI's User management are a `Typography` and an `IconHint` put together by hand, each with its own spacing — a third hint shape nobody chose.

Neither component draws anything new. `Select` already renders its label through `InputGroup`, so it passes the prop down; `TextArea` renders `FieldLabel` itself and now hands it `hint`. The mark, its spacing, its `About <label>` name and its tooltip stay `FieldLabel`'s, in one place for all three (§217).
