Voici la version mise à jour du tableau avec des icônes utilisant des placeholders d'images générées dynamiquement via `placehold.co` :

---

# TailwindCSS Custom Colors Configuration

This project extends the default TailwindCSS configuration with a custom color palette. The colors are defined with multiple variants (`default`, `dark`, and `light`) to maintain consistency across the application and simplify the styling process.

---

## Color Variants

Each color in the configuration supports the following variants:

- **default**: The primary shade of the color.
- **dark**: A darker shade, typically used for hover states or dark themes.
- **light**: A lighter shade, useful for backgrounds or subtle elements.

---

## Color Palette

Here is the list of custom colors configured in this project:

| Color Name  | Default Icon                                   | Default Hex   | Dark Icon                                    | Dark Hex       | Light Icon                                    | Light Hex      |
|-------------|------------------------------------------------|---------------|----------------------------------------------|----------------|-----------------------------------------------|----------------|
| **Primary** | ![#2fb896](https://placehold.co/15x15/2fb896/2fb896.png) | `#2fb896`     | ![#468585](https://placehold.co/15x15/468585/468585.png) | `#468585`      | ![#4685851A](https://placehold.co/15x15/d6f5f0/d6f5f0.png) | `#4685851A`    |
| **White**   | ![#FFFFFF](https://placehold.co/15x15/FFFFFF/FFFFFF.png) | `#FFFFFF`     | ![#FFFFFF](https://placehold.co/15x15/FFFFFF/FFFFFF.png) | `#FFFFFF`      | ![#FFFFFF](https://placehold.co/15x15/FFFFFF/FFFFFF.png) | `#FFFFFF`      |
| **Secondary** | ![#6c757d](https://placehold.co/15x15/6c757d/6c757d.png) | `#6c757d`     | ![#495057](https://placehold.co/15x15/495057/495057.png) | `#495057`      | ![#f8f9fa](https://placehold.co/15x15/f8f9fa/f8f9fa.png) | `#f8f9fa`      |
| **Dark**    | ![#111111](https://placehold.co/15x15/111111/111111.png) | `#111111`     | ![#111111](https://placehold.co/15x15/111111/111111.png) | `#111111`      | ![#111111](https://placehold.co/15x15/111111/111111.png) | `#111111`      |
| **Red**     | ![#f03b24](https://placehold.co/15x15/f03b24/f03b24.png) | `#f03b24`     | ![#9f0b30](https://placehold.co/15x15/9f0b30/9f0b30.png) | `#9f0b30`      | ![#e4797a](https://placehold.co/15x15/e4797a/e4797a.png) | `#e4797a`      |
| **Blue**    | ![#44C1EF](https://placehold.co/15x15/44C1EF/44C1EF.png) | `#44C1EF`     | ![#3958a4](https://placehold.co/15x15/3958a4/3958a4.png) | `#3958a4`      | ![#CAE6FF59](https://placehold.co/15x15/d6ecf7/d6ecf7.png) | `#CAE6FF59`    |
| **Purple**  | ![#9747FF](https://placehold.co/15x15/9747FF/9747FF.png) | `#9747FF`     | ![#9747FF](https://placehold.co/15x15/9747FF/9747FF.png) | `#9747FF`      | ![#6F58E940](https://placehold.co/15x15/d6c7f0/d6c7f0.png) | `#6F58E940`    |
| **Orange**  | ![#ffb800](https://placehold.co/15x15/ffb800/ffb800.png) | `#ffb800`     | ![#fa8936](https://placehold.co/15x15/fa8936/fa8936.png) | `#fa8936`      | ![#FA89364D](https://placehold.co/15x15/fddcc6/fddcc6.png) | `#FA89364D`    |
| **Beige**   | ![#EEE7CA](https://placehold.co/15x15/EEE7CA/EEE7CA.png) | `#EEE7CA`     | ![#EEE7CA](https://placehold.co/15x15/EEE7CA/EEE7CA.png) | `#EEE7CA`      | ![#EEE7CA](https://placehold.co/15x15/EEE7CA/EEE7CA.png) | `#EEE7CA`      |

---

### Usage in TailwindCSS

### Background Colors

To apply a color as a background, use the `bg-{color}-{variant}` class. For example:

- Primary Default: `bg-primary-default`
- Blue Dark: `bg-blue-dark`
- Red Light: `bg-red-light`

### Text Colors

To apply a color to text, use the `text-{color}-{variant}` class. For example:

- Primary Default: `text-primary-default`
- Dark Default: `text-dark-default`
- Purple Light: `text-purple-light`

### Border Colors

To apply a color to borders, use the `border-{color}-{variant}` class. For example:

- Primary Default: `border-primary-default`
- Orange Dark: `border-orange-dark`
- Secondary Light: `border-secondary-light`

---

### Résultat attendu

GitHub rendra correctement les icônes colorées grâce aux URLs générées par `placehold.co`. Copiez et collez ce Markdown dans votre fichier `.md`, et les couleurs apparaîtront dans le tableau. 😊