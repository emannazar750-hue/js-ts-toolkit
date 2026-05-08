// Deep Clone
function deepClone<T>(obj: T): T {
    return structuredClone(obj);
}

// Debounce
function debounce<T extends (...args: any[]) => void>(
    func: T,
    delay: number = 300
): (...args: Parameters<T>) => void {

    let timeout: ReturnType<typeof setTimeout>;

    return (...args: Parameters<T>) => {

        clearTimeout(timeout);

        timeout = setTimeout(() => {
            func(...args);
        }, delay);
    };
}

// Fetch Wrapper
async function fetchData<T>(
    url: string,
    options: RequestInit = {}
): Promise<T | null> {

    try {

        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error("Fetch Error");
        }

        return await response.json() as T;

    } catch (error) {

        console.log(error);
        return null;
    }
}

// groupBy
function groupBy<T, K extends keyof T>(
    array: T[],
    key: K
): Record<string, T[]> {

    return array.reduce((result, item) => {

        const group = String(item?.[key] ?? "Unknown");

        if (!result[group]) {
            result[group] = [];
        }

        result[group].push(item);

        return result;

    }, {} as Record<string, T[]>);
}