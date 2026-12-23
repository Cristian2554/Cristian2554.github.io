---
# TEMPLATE: copy this file, rename it (lowercase-with-hyphens.md) and edit.
# The file name becomes the address: my-first-post.md -> /blog/my-first-post/
title: 'Sample post: everything you can do'
date: 2026-12-23            # YYYY-MM-DD, newest posts are listed first
summary: 'A template that shows every kind of formatting. It never appears on the live site.'
tag: gamedev                # gamedev, piano or life
draft: true                 # true = only in your local preview. Set to false to publish.
---

Open with a paragraph that says what the post is about. You can write **bold**, *italic*, ***both*** and ~~crossed out~~ text, add [a link](https://github.com/Cristian2554), or name something like `UGameplayAbility` in the middle of a sentence.

The post title is already the biggest heading, so start your own headings with two `#` marks.

## A section

A blank line starts a new paragraph.

### A smaller heading

Use three `#` marks for a part inside a section.

## Lists

- A bullet point
- Another one
  - A nested point, indented by two spaces

1. First step
2. Second step
3. Third step

- [x] Something done
- [ ] Something still to do

## Quotes and notes

> A quote, or a thought you want to set apart from the rest.

A footnote keeps a side remark out of the way.[^1]

[^1]: This text appears at the bottom of the post.

## Code

Name the language after the three backticks and it gets coloured.

```cpp
UCLASS()
class UMyDashAbility : public UGameplayAbility
{
    GENERATED_BODY()

    // Time before the player can dash again
    UPROPERTY(EditDefaultsOnly)
    float Cooldown = 1.5f;
};
```

```csharp
public class Dash : MonoBehaviour
{
    [SerializeField] private float cooldown = 1.5f;
}
```

```gdscript
extends CharacterBody3D

@export var cooldown: float = 1.5

func dash() -> void:
    print("Dash!")
```

```python
def cooldown_left(now: float, ready_at: float) -> float:
    return max(0.0, ready_at - now)
```

## A table

| Ability | Cost | Cooldown |
| ------- | ---: | -------: |
| Dash    |   10 |    1.5 s |
| Shield  |   25 |      8 s |

## A picture

Put the file in `public/blog/` and write its path starting with `/blog/`. Remove location data from photos first.

![A placeholder drawing of mountains and a sun](/blog/sample-image.svg)

For a caption, use this instead:

<figure>
  <img src="/blog/sample-image.svg" alt="The same placeholder drawing" />
  <figcaption>A caption, scribbled underneath.</figcaption>
</figure>

## A video

For YouTube, replace the ID at the end of the address. It is the part after `youtu.be/`.

<iframe src="https://www.youtube-nocookie.com/embed/3V6QkOoiRm4" title="Relentless prototype" allowfullscreen></iframe>

For a short clip of your own, put it in `public/blog/` and use `<video controls src="/blog/my-clip.mp4"></video>`. Keep it small, because GitHub rejects files over 100 MB.

## A sound

Handy for piano posts. This one is a C major chord.

<audio controls src="/blog/sample-chord.wav"></audio>

## Something to fold away

<details>
  <summary>Click to see the long version</summary>
  <p>Good for spoilers, long logs or a tangent only some readers want.</p>
</details>

---

A line made of three dashes, like the one above, separates the ending from the rest.
