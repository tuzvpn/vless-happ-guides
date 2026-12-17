# VLESS Reality & Happ / v2RayTun / v2rayNG / Hiddify Guides

Открытый технический справочник по протоколу VLESS Reality (TCP, XHTTP, gRPC), настройке клиентов на iOS, Android, Windows, macOS, Linux, Apple TV, Android TV, роутерах Keenetic / OpenWrt и диагностике утечек IP/WebRTC/DNS.

Справочник поддерживается командой [TUZVPN](https://www.tuzvpn.com/vpn) (подписки VLESS Reality, 12 локаций, автообновление серверов, LTE-узлы для мобильных белых списков, бесплатный тест на 5 дней через Telegram).

## Бесплатные онлайн-инструменты (локально в браузере)

- **Проверка VLESS / VMess / Trojan / Shadowsocks ключа и генератор QR-кода:** [www.tuzvpn.com/tools/vless](https://www.tuzvpn.com/tools/vless) - разбирает параметры `security=reality`, `pbk`, `sni`, `flow`, `type` и строит QR для Happ, v2RayTun и Hiddify без отправки ключа на сервер.
- **Проверка IP, ASN, утечек WebRTC и таймзоны:** [www.tuzvpn.com/ip](https://www.tuzvpn.com/ip) (English: [www.tuzvpn.com/en/ip](https://www.tuzvpn.com/en/ip)).
- **CLI-утилита в этом репозитории:** `node tools/inspect-vless.mjs "vless://..."` (без внешних зависимостей).

## Содержание

1. [Настройка Happ на iOS, Android, Windows, macOS, Android TV и Apple TV](./guides/happ-setup.md)
2. [Матрица VLESS-клиентов: Happ, INCY, v2RayTun, v2rayNG, Hiddify, Streisand, FoXray, V2Box, Shadowrocket, NekoBox, v2rayN, Clash Verge, Karing](./guides/vless-clients-matrix.md)
3. [VLESS Reality на роутере (Keenetic OPKG / xkeen и OpenWrt)](./guides/router-keenetic-openwrt.md)
4. [Диагностика утечек IP, WebRTC, часового пояса и DNS](./guides/dns-webrtc-leak-check.md)

## Быстрый выбор клиента по платформе

| Платформа | Рекомендуемый клиент | Альтернативы | Подробная инструкция |
| --- | --- | --- | --- |
| iPhone / iPad | Happ | v2RayTun, Streisand, FoXray, V2Box, Shadowrocket | [VPN для iPhone](https://www.tuzvpn.com/vpn/iphone) |
| Android | Happ | v2rayNG, Hiddify, v2RayTun, NekoBox, V2Box | [VPN для Android](https://www.tuzvpn.com/vpn/android) |
| Windows | Happ | v2rayN, Clash Verge Rev, Hiddify, Karing | [VPN для Windows](https://www.tuzvpn.com/vpn/windows) |
| macOS | Happ | Clash Verge Rev, FoXray, Hiddify, Karing | [VPN для Mac](https://www.tuzvpn.com/vpn/mac) |
| Android TV / Apple TV | Happ | Настройка VLESS на роутере | [Android TV](https://www.tuzvpn.com/vpn/televizor) / [Apple TV](https://www.tuzvpn.com/vpn/apple-tv) |
| Домашний роутер | Keenetic (xkeen) / OpenWrt | sing-box / Xray / Podkop | [VPN на роутер](https://www.tuzvpn.com/vpn/router) / [Keenetic](https://www.tuzvpn.com/vpn/keenetic) |

## Как проверить ключ из терминала

```bash
node tools/inspect-vless.mjs "vless://11111111-2222-4333-8444-555555555555@198.51.100.10:443?security=reality&sni=www.microsoft.com&pbk=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA&fp=chrome&flow=xtls-rprx-vision&type=tcp#Demo"
```

## Полезные разборы

- [Почему одиночные VLESS ключи быстро умирают и чем отличается подписка](https://www.tuzvpn.com/vpn/vless-klyuchi)
- [Не работает Happ: 4 частые причины и быстрая проверка](https://www.tuzvpn.com/vpn/ne-rabotaet-happ)
- [Не работает VLESS ключ: разбор ошибок timeout и EOF](https://www.tuzvpn.com/vpn/oshibka-vless)
- [Как работают белые списки мобильных операторов и LTE-серверы](https://www.tuzvpn.com/vpn/belye-spiski)
- [Утечка DNS: как проверить и закрыть](https://www.tuzvpn.com/blog/dns-leak)
- [Полный каталог инструкций и сценариев](https://www.tuzvpn.com/vpn)

Поддержка и вопросы по документации: `operator@tuzvpn.com`.
