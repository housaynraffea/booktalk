# BookTalk

<img src="./client/public/favicon.svg" alt="BookTalk Icon" width="200"/>

> #### Declaration of AI use
> 
> Claude Sonnet 5.5 was used to create the `load_dumps.py` script and the book queries necessary to set up book data for the "BOOK"-table using Open Library's monthly data dumps (You can find the 'book_add_raw_data()' query in the `book.sql`-file under the database folder, as well as the database's own setup instructions. The database setup instructions were written by me). This resulted in making importing more books in the future more easier if, for example, I wanted to host the project somewhere where the database is big enough to store more than 10 million books (Not every single book can be represented, though).
>
> Claude was also used to generate the seed-tests necessary to test if the 'Recommended' and 'Popular' algorithms for BookTalk worked as they should (`seed_test.sql` in the database folder). 
>
> The output was manually read, reviewed, researched and changed so that I could get a better understanding of the generated script & queries. Everything else in the project is made by me.

**BookTalk** is a 'social' book-reviewing website where users can search for and *review* books that they have read (by putting *1-5 stars* and an *optional description* of the review), and where other users can also *comment* on the reviews. On the homepage, you can find *recommended books* (for you), and *popular books* (for everyone). The user can decide if they want to remove these two features from the homepage in the website's *settings*. Other things you can do in the *settings* page are (for example), change your profile picture, username and password, change the website's theme, and more.

Some features weren't implemented because they were either out of scope, or that I didn't have enough time to implement them before the deadline (1. December).

BookTalk uses the monthly dumps from the Open Library API for the following features in the project:

- Searching for books, or for your favorite books in the settings page (either by book title or book author)
- Showing the book cover, book title, book description (if available), book author for:
  - Reviews from users that use said book
  - Home-page's "Recommended" and "Popular" panels (Cover)
  - The "Favourite book" in a user's profile page (Cover)
  - The list of reviews on books that a user has made, available on their profile page (Cover)

BookTalk is mainly inspired by letterboxd.

Unfortunately, since I know this is public, and since I know that many people can come in and post Issues and Pull Requests to this GitHub project, I cannot accept any requests or changes from other users as this is an academic project for USN (University of South-Eastern Norway). I am the only one that can authorize and make changes to this GitHub repository.

## Technology used

- Software: VSCodium (telemetry-free version of Visual Studio Code) or just Visual Studio Code
  - Extensions: Live Server, Prettier, Error Lens
- Framework: React + Vite + Express
- Programming language: TypeScript
- Linter: Oxlint
- Database: PostgreSQL

## Get started

1. Clone the project and run `npm install` in each folder (including root) after to install the project's dependencies:

```bash
git clone https://github.com/housaynraffea/booktalk.git
cd booktalk
npm install
cd client
npm install
cd ..
cd server
npm install
```

2. Copy the .env.example files in both the server & client folder:

```bash
cd client
cp .env.example .env
cd ..
cd server
cp .env.example .env
```

3. You can run both the client and server individually if you want to. You can also run `npm run dev` from the project root. This runs both the client and the server at the same time. To read more about it, scroll down to the 'Project'-chapter below

### Project structure

```none
.
├── client/                      Client-side code (React + Vite & TypeScript)
│   ├── public/                  Static assets
│   └── src/
│       ├── pages/               Route-level pages
│       ├── features/
│       │   └── routes/          AppRoutes: the app's route table
│       ├── common/
│       │   ├── components/      Shared UI components
│       │   ├── hooks/           Shared hooks
│       │   ├── utils/           Helpers
│       │   ├── types/           Shared TypeScript types
│       │   ├── constants/       Shared constants
│       │   ├── context/         React context providers
│       │   ├── assets/          Images, fonts, etc.
│       │   └── styles/          Global and shared CSS
│       └── api/                 API methods used throughout the website
├── database/                    PostgreSQL & Database setup scripts
└── server/                      Server-side code (Database connections, APIs & Express server)
```

Imports across the client's folders use the `@/` prefix, which maps to `src/`
(for example `@/common/components/global/navbar.tsx`). It's configured in both
`vite.config.ts` and `tsconfig.app.json` for the client-side code, so make sure that both files are synced there.

### Client

The client (by default, assuming you're running the developer version) listens on port 5173. It DOES get requests from the server's port (3000). This is configured in the client's `vite.config.ts` file. This is how the project is set up, in the `main.tsx` file:

```tsx
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <SettingsProvider>
          <AppRoutes/>
        </SettingsProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
```

`BrowserRouter` is react's own client-side router. `AuthProvider` sets up everything related to the user that is logged in (session cookies, whether they are logged in or not). `SettingsProvider` takes care of the client's user settings and saves them in the form of cookies. `AppRoutes` is the route table defined by the project;

```tsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/book/:key" element={<Book />} />
  <Route path="/profile/:username" element={<Profile />} />
  <Route path="/review/:review_id" element={<Review />} />
  <Route path="/settings" element={<Settings />} />
  <Route path="*" element={<Home />} />
</Routes>
```

The following commands can be run in the terminal, as defined in the `package.json` file:

|Command|What it does|
|---------|---------|
|`npm run dev`|Start the Vite dev server|
|`npm run build`|Type-check (`tsc -b`) and build for production|
|`npm run preview`|Serve the production build locally|
|`npm run lint`|Lint with oxlint|

### Server

The server listens on port 3000 (Last line of code in the server's `index.ts` file). The server also sets up the necessary routers for the project.

You'll also notice that the .env.example file has a `SESSION_SECRET` variable. This can be generated by running the following code in the terminal:

```sh
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

This secret variable is used by express to hash the current session.

The following command can be run in the terminal, as defined in the `package.json` file:

|Command|What it does|
|---------|---------|
|`npm run dev`|Starts the server (also prints console logs while running)|

### Project

The `concurrently` npm package allows executing multiple commands, concurrently. This is especially great if a developer has more than one project/modules/other stuff in a repository, since it would be a hassle to have (for example) two terminals running at the same time to run both the client and the server. Simply running this command in the project's root folder will launch both the client and the server;

|Command|What it does|
|---------|---------|
|`npm run dev`|Starts both the client & the server|

(This is why you see the `package.json` file on the root folder for the repo. It's important as it makes running two commands separately less of a hassle for me & you.)

There's also a `database` folder meant to set up the project's database. It has all the necessary create & seed testing scripts for the project (You'll have to create the database yourself and set up the `.env` file).

### API

Everything in the API is done on port 3000. The following API methods are currently available:

#### Authentication API

|Method|End point|Description|
|------|---------|----------|
|POST|/auth/register|Register a new account|
|POST|/auth/login|Log into an account|
|POST|/auth/logout|Log out of an account|
|GET|/auth/me|Get user information (account id, username, display name)|

The authentication API introduces another variable: whether a user is logged in or not ('requireLogin'). This variable is used to restrict certain methods from bad actors in the API (I know users who are also logged in may also act as 'bad actors', but you know what I mean).

In the API chapters below, another column shows whether or not the user needs an account to be able to access certain methods.  

#### Books API

|Method|End point|Description|Requires login|
|------|---------|----------|----------|
|GET|/books/search|Search for a list of books|No|
|GET|/books/recommended/:account_id|Get 5 recommended books for an account|Yes|
|GET|/books/popular/this-week|Get 5 popular books this week|No|
|GET|/books/popular/this-month|Get 5 popular books this month|No|
|GET|/books/popular/this-year|Get 5 popular books this year|No|
|GET|/books/:key|Get one book|No|
|GET|/books/:key/reviews|Get all reviews from one book|No|
|POST|/books/:key/reviews|Create/Update a review|Yes|

Book reviews can be updated over time. The reason as to why there isn't a PATCH here (in place of, or next to the POST method) is because you would have to create a review first to update it.

#### Accounts API

|Method|End point|Description|Requires login|
|------|---------|----------|----------|
|GET|/accounts/search|Search for a list of accounts|No|
|GET|/accounts/username-available|Check whether a username is taken or not|No|
|GET|/accounts/:account_id|Get one account|No|
|GET|/accounts/:account_id/reviews|Get all reviews from one account|No|
|GET|/accounts/by-username/:username|Get an account by its username|No|
|PATCH|/accounts/me|Update account information|Yes|
|PUT|/me/profile-picture|Upload a profile picture|Yes|
|DELETE|/me/profile-picture|Delete your own profile picture|Yes|
|GET|/:account_id/profile-picture|Get an account's profile picture|No|

You should know that there isn't any censorship placed on usernames, display names, bios, and profile pictures. While I know I can achieve this with blacklists, its more difficult to do so with profile pictures.

#### Review API

|Method|End point|Description|Requires login|
|------|---------|----------|----------|
|GET|/reviews/:review_id|Get one review|No|
|DELETE|/reviews/:review_id|Delete one review|Yes|
|GET|/reviews/:review_id/comments|Get all comments in one review|No|
|POST|/reviews/:review_id/comments|Create a comment in one review|Yes|
|DELETE|/reviews/comments/:comment_id|Delete your comment from a review|Yes|

The wording is intentional here. You can only delete YOUR own comment from a review. The owner of a review can only delete their own review. They can't delete other users' commments from a review (Nor is there an option implemented to not allow comments on a review).

## Website

While there are two versions of the project (client and server), I cannot find a sustainable & free way to deploy/host the server somewhere. You still have the opportunity to run the project yourself!
Otherwise, a link to the website will be provided below.
