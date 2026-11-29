export type Book = {
    key: string;
    title: string;
    description: string;
    authors: string;
    cover: number | null;
}

export type PopularBook = {
    key: string;
    title: string;
    cover: number | null;
    stars: string;
}

export type RecommendedBook = {
    key: string;
    title: string;
    cover: number | null;
    score: number;
    recommenders: number;
};

const API_URL = import.meta.env.VITE_API_URL;

export async function searchBooks(searchText: string, signal: AbortSignal): Promise<Book[]> {
    const response = await fetch(
        `${API_URL}/books/search?q=${encodeURIComponent(searchText)}`,
        { signal });
    
    if (!response.ok) throw new Error("Search failed!");
    const data = await response.json();
    return data.books;
}

export async function getBook(searchText: string, signal: AbortSignal): Promise<Book | null> {
    const response = await fetch(
        `${API_URL}/books/${encodeURIComponent(searchText)}`,
        { signal });
    
    if (response.status === 400) return null;
    if (!response.ok) throw new Error("Could not load book!");
    return await response.json();
}

export async function getPopularBooks(timeframe: string, signal: AbortSignal): Promise<PopularBook[]> {
    const response = await fetch(
        `${API_URL}/books/popular/${timeframe}`,
        { signal });
    
    if (response.status === 400) return [];
    if (!response.ok) throw new Error("Could not load popular books!");
    
    const data = await response.json();
    return data.books;
}

export async function getAccountRecommendedBooks(account_id: number, signal: AbortSignal): Promise<RecommendedBook[]> {
    const response = await fetch(
        `${API_URL}/books/recommended/${account_id}`,
        { signal, credentials: "include" });
    
    if (response.status === 400) return [];
    if (!response.ok) throw new Error("Could not load recommended books!");
    
    const data = await response.json();
    return data.books;
}

export function coverURL(coverId: number | null, size: "S" | "M" | "L" = "M") {
    if (!coverId) return "/cover-placeholder.svg"
    return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}