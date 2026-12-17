# Матрица совместимости VLESS-клиентов

Одна стандартная ссылка подписки VLESS Reality работает практически во всех современных клиентах Xray и sing-box. Главное отличие между клиентами - интерфейс, поддержка режима TUN и способ настройки обхода локальных сайтов РФ.

| Клиент | Платформы | Формат импорта | Автообход банков РФ из подписки | Инструкция |
| --- | --- | --- | --- | --- |
| **Happ** | iOS, Android, Windows, macOS, Linux, Android TV, Apple TV | URL подписки / QR | Да (приходит в подписке) | [tuzvpn.com/vpn/happ](https://www.tuzvpn.com/vpn/happ) |
| **INCY** | iOS, Android, Windows, macOS, Linux | URL подписки / QR | Ручные правила / отключение | [tuzvpn.com/vpn/incy](https://www.tuzvpn.com/vpn/incy) |
| **v2RayTun** | iOS, Android, Windows, macOS | URL подписки / QR | Ручные правила в настройках | [tuzvpn.com/vpn/v2raytun](https://www.tuzvpn.com/vpn/v2raytun) |
| **v2rayNG** | Android | URL подписки / QR | Per-app bypass / geoip:ru | [tuzvpn.com/vpn/v2rayng](https://www.tuzvpn.com/vpn/v2rayng) |
| **Hiddify** | Windows, macOS, Linux, Android, iOS | URL подписки / QR | Выбор региона РФ в настройках | [tuzvpn.com/vpn/hiddify](https://www.tuzvpn.com/vpn/hiddify) |
| **Streisand** | iOS, iPadOS | URL подписки / QR | Раздел Routing в клиенте | [tuzvpn.com/vpn/streisand](https://www.tuzvpn.com/vpn/streisand) |
| **FoXray** | iOS, macOS | URL подписки / QR | Раздел Routing в клиенте | [tuzvpn.com/vpn/foxray](https://www.tuzvpn.com/vpn/foxray) |
| **V2Box** | iOS, Android | Add Subscription / QR | Ручные правила | [tuzvpn.com/vpn/v2box](https://www.tuzvpn.com/vpn/v2box) |
| **Shadowrocket** | iOS, iPadOS | Subscribe / QR | Config -> Direct для RU | [tuzvpn.com/vpn/shadowrocket](https://www.tuzvpn.com/vpn/shadowrocket) |
| **NekoBox / NekoRay** | Android, Windows, Linux | Subscription Group | Per-app / Route Settings | [tuzvpn.com/vpn/nekobox](https://www.tuzvpn.com/vpn/nekobox) |
| **v2rayN** | Windows, macOS, Linux | Subscription Group | Пресеты маршрутизации + TUN | [tuzvpn.com/vpn/v2rayn](https://www.tuzvpn.com/vpn/v2rayn) |
| **Clash Verge Rev** | Windows, macOS, Linux | Profiles URL | YAML правила + TUN | [tuzvpn.com/vpn/clash-verge](https://www.tuzvpn.com/vpn/clash-verge) |
| **Karing** | iOS, Android, Windows, macOS | Add Profile URL | Мастер выбора страны | [tuzvpn.com/vpn/karing](https://www.tuzvpn.com/vpn/karing) |

Если нужно проверить параметры вашей строки `vless://` или быстро сделать QR-код для переноса с ПК на телефон, откройте локальный анализатор [www.tuzvpn.com/tools/vless](https://www.tuzvpn.com/tools/vless).
