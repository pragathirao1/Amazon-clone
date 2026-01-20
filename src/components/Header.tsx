'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Header() {
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('All');
    const router = useRouter();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.push(`/productSearch?q=${encodeURIComponent(query)}&category=${encodeURIComponent(category)}`);
    };

    return (
        <header className="header">
            <Link href="/productSearch" className="logo">Amazon Clone</Link>
            <form className="search-bar" onSubmit={handleSearch}>
                <select
                    className="search-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="All">All Categories</option>
                    <option value="Books">Books</option>
                    <option value="Home">Home</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Home & Kitchen">Home & Kitchen</option>
                </select>
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search Amazon Clone"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button type="submit" className="search-button">
                    <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 96 960 960" width="24"><path d="M784 936 532 684q-30 24-74 38t-94 14q-109 0-184.5-75.5T104 476q0-109 75.5-184.5T364 216q109 0 184.5 75.5T624 476q0 50-14 94t-38 74l252 252-40 40ZM364 676q83 0 141.5-58.5T564 476q0-83-58.5-141.5T364 276q-83 0-141.5 58.5T164 476q0 83 58.5 141.5T364 676Z" /></svg>
                </button>
            </form>
        </header>
    );
}
