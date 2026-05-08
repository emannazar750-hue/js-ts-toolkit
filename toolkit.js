"use strict";
// Deep Clone
function deepClone(obj) {
    return structuredClone(obj);
}
// Debounce
function debounce(func, delay = 300) {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            func(...args);
        }, delay);
    };
}
// Fetch Wrapper
async function fetchData(url, options = {}) {
    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error("Fetch Error");
        }
        return await response.json();
    }
    catch (error) {
        console.log(error);
        return null;
    }
}
// groupBy
function groupBy(array, key) {
    return array.reduce((result, item) => {
        const group = String(item?.[key] ?? "Unknown");
        if (!result[group]) {
            result[group] = [];
        }
        result[group].push(item);
        return result;
    }, {});
}
