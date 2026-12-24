---
name: book-writing
description: Write, edit, and organize articles in the Data Science book.
---

# Writing Guide

## Book structure

- **Book:** The entire Data Science project, built with Jupyter Book and MyST.
- **Chapter:** A numbered directory covering a broad subject, e.g. `06_machine_learning/`.
- **Article:** A Markdown file or Jupyter notebook covering a specific topic within a chapter, e.g. `02_sklearn_classification.ipynb`.
- **Section:** A numbered subdivision of an article.

## Chapters and articles

- Name chapter directories `NN_chapter_name`.
- Name article files `NN_topic_name.md` or `NN_topic_name.ipynb`. Number articles within each chapter.
- Use lowercase snake_case for file and directory names.
- Define chapter titles and order in `config/toc.yml`. Ensure the TOC includes both `.md` and `.ipynb` articles as needed.
- Keep unfinished articles in `future_works/`.

## Article structure

Use Markdown for text, equations, and static images. In notebooks, use code cells for executable examples; in Markdown files, use fenced code blocks.

```markdown
# Sklearn: Classification
## 1. K-Nearest Neighbors
### 1.1. Algorithm
#### Distance metrics
### 1.2. Implementation
## 2. Next topic
```

Use one article title. Number sections and subsections, not fourth-level headings. Do not include the article number in its title.

## Images and other files

- Store static images in `image/chap_NN/`, matching the chapter number.
- Use descriptive snake_case filenames.
- Place images in Markdown cells near the relevant text. Use relative paths, center the image, and set an appropriate height.

```markdown
:::{image} ../image/chap_06/svm_hard.svg
:height: 300px
:align: center
:::
```

- Store datasets in `data/` and generated files in `export/chap_NN/`.
- Store Draw.io source diagrams in `image/raw.drawio`.

## Writing style

- Write in clear, concise technical English.
- Treat the book as a reference, not a beginner tutorial.
- Avoid filler, repetition, and unnecessary background.
- Use backticks for code identifiers and LaTeX for mathematical notation (`$...$`, `$$...$$`).
- Link to official documentation for libraries and APIs where appropriate.
- Follow the existing notation and terminology.

## MyST formatting

Follow the examples in `README.md` for images, callouts, dropdowns, tabs, Mermaid diagrams, and notebook cell tags.
