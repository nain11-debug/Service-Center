# Sulu Booking Hub

## Partner portal

Open `Partners/index.html` to sign in to a partner dashboard.

The static preview uses the following login information:

| Business name | Username | Password | Partner dashboard |
| --- | --- | --- | --- |
| Jolo Fast Ferry | `jolo-fast-ferry` | `Partner123!` | `Partners/jolo-fast-ferry.html` |
| Sulu Bay Hotel | `sulu-bay-hotel` | `Partner123!` | `Partners/sulu-bay-hotel.html` |
| Bud Bongao Stays | `bud-bongao-stays` | `Partner123!` | `Partners/bud-bongao-stays.html` |
| Peaceful Garden Venue | `peaceful-garden-venue` | `Partner123!` | `Partners/peaceful-garden-venue.html` |
| Sulu Rides | `sulu-rides` | `Partner123!` | `Partners/sulu-rides.html` |
| Island Table Catering | `island-table-catering` | `Partner123!` | `Partners/island-table-catering.html` |

For each account, enter the exact business name shown in the table, enter the matching username, and enter `Partner123!` as the password.

## Static preview security notice

The partner login is implemented with static frontend code and browser session storage. The credentials and authorization logic are visible in the project source and do not provide production-grade security.

Before deployment, replace this preview with server-side authentication, protected APIs or routes, hashed passwords, server-managed sessions, and authorization checks that ensure each partner can access only their own business data.
