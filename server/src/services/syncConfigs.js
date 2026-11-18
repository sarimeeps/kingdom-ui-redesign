function parseBook(item) {
    const separator = ' by '
    const index = item.name.toLowerCase().lastIndexOf(separator)

    const base = {
        price: item.price / 100,
        isbn: item.code,
        available: item.available ?? true
    }

    if (index === -1) {
        return {
            ...base,
            title: item.name,
            author: null
        }
    }
    return {
        ...base,
        title: item.name.slice(0, index),
        author: item.name.slice(index + separator.length),
    }
}

function parseKpop(item) {
    const separator = ' - '
    const index = item.name.toLowerCase().lastIndexOf(separator)

    const base = {
        price: item.price / 100,
        cloverId: item.id,
        available: item.available ?? true
    }

    if (index === -1) {
        return {
            ...base,
            artist: item.name,
            album: null
        }
    }
    return {
        ...base,
        artist: item.name.slice(0, index),
        album: item.name.slice(index + separator.length),
    }
}

export const bookConfig = {
    categoryId: process.env.ROM_BOOK_CAT_ID,
    table: 'books',
    key: 'isbn',
    columns: {
        book_title: 'text',
        book_author: 'text',
        book_price: 'numeric',
        isbn: 'text',
        book_available: 'boolean'
    },
    updateColumns: ['book_price', 'book_available'],
    parse: (item) => {
        if (!item.code) return null
        const b = parseBook(item)
        return {
            book_title: b.title,
            book_author: b.author,
            book_price: b.price,
            isbn: b.isbn,
            book_available: b.available
        }
    }
}