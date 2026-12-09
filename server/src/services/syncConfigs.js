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
            title: null
        }
    }
    return {
        ...base,
        artist: item.name.slice(0, index),
        title: item.name.slice(index + separator.length),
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

export const kpopConfig = {
    categoryId: process.env.KPOP_CAT_ID,
    table: 'kpop',
    key: 'clover_id',
    columns:  {
        kpop_artist: 'text',
        kpop_title: 'text',
        kpop_price: 'numeric',
        clover_id: 'text',
        kpop_available: 'boolean'
    },
    updateColumns: ['kpop_price', 'kpop_available'],
    parse: (item) => {
        if (!item.id) return null
        const k = parseKpop(item)
        return {
            kpop_artist: k.artist,
            kpop_title: k.title,
            kpop_price: k.price,
            clover_id: k.cloverId,
            kpop_available: k.available
        }
    }
}