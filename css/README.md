# Stil katmanları

`index.html` önce `game.css` dosyasını, sonra `theme.css` dosyasını yükler. Böylece temel yerleşim tema katmanından bağımsız kalır.

Yetenek arayüzlerinin stilleri ilgili JavaScript paketi tarafından ihtiyaç anında yüklenir: Codex için `eldoria_codex.css`, savaşçı sunumu için `warrior-ui-rework.css`.

`experiments/` altındaki stiller yalnızca eski tasarım denemelerinin arşividir; çalışma zamanı tarafından yüklenmez. Yeni CSS düzeltmelerini ilgili bileşenin ana kuralına ekle, aynı seçicinin sonuna yeni bir yama bloğu ekleyerek biriktirme.
