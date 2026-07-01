# Text Marquee Ticker

Бесконечная **бегущая строка** с чередованием цветов — hero-эффект брендового сайта.

**Источник:** cImpossible — [`TickerComponent.vue`](../_sources/cImpossible/components/TickerComponent.vue) (Nuxt + `marquee-text`).

## Проблема

Крупный типографический ticker на главной: плавный loop без разрыва, два цвета в одной строке, `prefers-reduced-motion`.

## Решение

CSS `@keyframes` + дублирование содержимого track для seamless loop. В production — Vue-компонент с repeat=50.

## Запуск

```bash
npx serve .
```

## Senior-сигнал

Дистилляция Vue/Nuxt-паттерна в zero-dependency CSS — понимание motion на уровне примитивов.
