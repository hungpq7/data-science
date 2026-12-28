---
name: book-writing
description: Write, edit, and organize articles in the Data Science book.
---

# Writing Guide

## 1. Writing style

- Write in clear, concise technical English.
- Treat the book as a reference, not a beginner tutorial.
- Avoid filler, repetition, and unnecessary background.
- Link to official documentation for libraries and APIs where appropriate.
- Follow the existing notation and terminology.

## 2. Book structure

### Terminology

- **Book:** The entire Data Science project, built with Jupyter Book and MyST.
- **Chapter:** A numbered directory covering a broad subject, e.g. `content/06_machine_learning/`.
- **Article:** A Markdown file or Jupyter notebook covering a specific topic within a chapter, e.g. `02_sklearn_classification.ipynb`.
- **Section:** A numbered subdivision of an article.

### Chapters and articles

- Store published chapters in `content/NN_chapter_name/`.
- Name article files `NN_topic_name.md` or `NN_topic_name.ipynb`. Number articles within each chapter.
- Use lowercase snake_case for file and directory names.
- Define chapter titles and order in `config/toc.yml`. Use `content/NN_chapter_name/*.{md,ipynb}` to include both formats.
- Keep unfinished articles in `content/future_works/`.

### Article structure

```markdown
# Sklearn: Classification
## 1. K-Nearest Neighbors
### 1.1. Algorithm
#### Distance metrics
### 1.2. Implementation
## 2. Next topic
```

Use one article title. Number sections and subsections, not fourth-level headings. Do not include the article number in its title.

## 3. Formatting and assets

### Hyperlinks

```markdown
[Jupyter Book](https://jupyterbook.org)
[`langchain`](https://www.langchain.com/)
```

### LaTeX

Use `$...---
name: book-writing
description: Write, edit, and organize articles in the Data Science book.
---

# Writing Guide

## 1. Writing style

- Write in clear, concise technical English.
- Treat the book as a reference, not a beginner tutorial.
- Avoid filler, repetition, and unnecessary background.
- Link to official documentation for libraries and APIs where appropriate.
- Follow the existing notation and terminology.

## 2. Book structure

### Terminology

- **Book:** The entire Data Science project, built with Jupyter Book and MyST.
- **Chapter:** A numbered directory covering a broad subject, e.g. `content/06_machine_learning/`.
- **Article:** A Markdown file or Jupyter notebook covering a specific topic within a chapter, e.g. `02_sklearn_classification.ipynb`.
- **Section:** A numbered subdivision of an article.

### Chapters and articles

- Store published chapters in `content/NN_chapter_name/`.
- Name article files `NN_topic_name.md` or `NN_topic_name.ipynb`. Number articles within each chapter.
- Use lowercase snake_case for file and directory names.
- Define chapter titles and order in `config/toc.yml`. Use `content/NN_chapter_name/*.{md,ipynb}` to include both formats.
- Keep unfinished articles in `content/future_works/`.

### Article structure

```markdown
# Sklearn: Classification
## 1. K-Nearest Neighbors
### 1.1. Algorithm
#### Distance metrics
### 1.2. Implementation
## 2. Next topic
```

Use one article title. Number sections and subsections, not fourth-level headings. Do not include the article number in its title.

## 3. Formatting and assets

### Hyperlinks

```markdown
[Jupyter Book](https://jupyterbook.org)
[`langchain`](https://www.langchain.com/)
```

 for inline math and `$...$` for display math.

### Code blocks

Use backticks for code identifiers. In notebooks, use code cells for executable examples; in Markdown files, use fenced code blocks with a language identifier.

````markdown
```python
import numpy as np
```
````

### Images

- Store static images in `image/chap_NN/`, matching the chapter number.
- Use descriptive snake_case filenames.
- Place images in Markdown near the relevant text. Use relative paths, center the image, and set an appropriate height.
- Store Draw.io source diagrams in `image/raw.drawio`.

```markdown
:::{image} ../../image/chap_06/svm_hard.svg
:height: 300px
:align: center
:::
```

### Datasets and exports

Store datasets in `data/` and generated files in `export/chap_NN/`. From articles, reference them as `../../data/` and `../../export/chap_NN/`.

### Callouts

**Note (blue)**

```markdown
:::{note}
Content.
:::
```

**Case (green)**

```markdown
:::{admonition} Case
:class: tip
Content.
:::
```

**Intuition (orange)**

```markdown
:::{admonition} Intuition
:class: attention
Content.
:::
```

**Pitfall (red)**

```markdown
:::{admonition} Pitfall
:class: danger
Content.
:::
```

### Dropdowns

```markdown
:::{dropdown} Click to reveal
Hidden content.
:::
```

### Toggleable admonitions

```markdown
:::{admonition} Transformer
:class: tip, toggle
Content.
:::
```

### Tabs

````markdown
::::{tab-set}
:::{tab-item} XGBoost
```python
from xgboost import XGBClassifier, XGBRegressor
```
:::
:::{tab-item} LightGBM
```python
from lightgbm import LGBMClassifier, LGBMRegressor
```
:::
::::
````

### Mermaid diagrams

```markdown
:::{mermaid}
:align: center
flowchart TB
  SGD --> Momentum
  SGD --> Adam
:::
```

### Notebook cell tags

- `scroll-output`
- `hide-cell`, `hide-input`, `hide-output`
- `remove-cell`, `remove-input`, `remove-output`

### Cell metadata

MyST-NB image metadata example from `README.md`:

```json
{
  "mystnb": {
    "image": {
      "scale": "80%",
      "align": "center"
    }
  }
}
```

See `README.md` for rendered examples.
