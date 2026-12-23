---
title: 'Sample post: how to write one'
date: 2026-12-23
summary: 'A draft that shows the formatting. It never appears on the live site.'
tag: gamedev
draft: true
---

Write each post as a Markdown file in `src/content/blog`. The file name becomes the address.

## A heading

Set `draft: false` when you want it published. Name the language after the three backticks and the block is coloured for you.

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
