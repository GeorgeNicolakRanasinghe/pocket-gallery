# Pocket Gallery

Pocket Gallery is a Savonia University of Applied Sciences mobile application project. Search the [Cleveland Museum of Art collection](https://openaccess-api.clevelandart.org/), inspect individual works and save favourites for offline viewing.

**Expo SDK 58** (Expo `~58.1.3`), React Native 0.88.2 and TypeScript. Tested on Android using Expo Go.

## Run on an Android phone

Install Git, Node.js LTS with npm and an Expo Go version compatible with SDK 58. Connect the phone and computer to the same Wi-Fi network.

```sh
git clone https://github.com/GeorgeNicolakRanasinghe/pocket-gallery.git
cd pocket-gallery
npm ci
npx expo start --go
```

Open Expo Go and scan the QR code in the terminal. Keep the terminal running. The app creates its SQLite database on first launch. No API key or separate database server is required.

If the network blocks local connections, stop the server with Ctrl+C and run `npx expo start --go --tunnel`. Scan the new QR code. A tunnel requires internet access and exposes the development server through a temporary public URL.

## Try the app

1. Search for **landscape** and open an artwork. Use **Load more** for additional results.
2. With Data saver off, save a favourite and check for **Image available offline** before disconnecting. Open **Saved** to filter by title or artist without a network connection.
3. In **Settings**, try **Large text** and **High contrast**. Preferences persist between sessions.
4. Enable **Data saver** and start a new search. The app requests five records at a time instead of twenty. Choose **Load image** in the detail view to fetch a remote image. New favourites save information only in this mode. Previously downloaded images remain available.

## Project structure

| Directory | Purpose |
| --- | --- |
| [design](design/) | Original screen sketches |
| [docs](docs/) | [Personas](docs/personas.md), [user journey](docs/user-journey.md) and [test tasks](docs/test-tasks.md) |
| [screens](screens/) and [components](components/) | Screens and shared interface elements |
| [hooks](hooks/) and [context](context/) | Search, favourites and preferences |
| [api](api/) | Museum API requests |
| [db](db/) | SQLite schema and Drizzle ORM repository |
| [services](services/) | Local image files and persistent settings |

## Check the code

Run these commands from the project directory after installing dependencies.

```sh
npx tsc --noEmit
npm run lint
```

## Submission history

- `before-test` retrospectively identifies the feature set used for the Android checks before the final visual redesign. The tag was created after those checks.
- `v1-final` identifies the submitted application and this README.

Artwork records and images come from the Cleveland Museum of Art. The bundled opening image is Frederic Edwin Church’s [Twilight in the Wilderness (1860)](https://www.clevelandart.org/art/1965.233).
