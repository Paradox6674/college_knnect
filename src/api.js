const API_BASE =
    import.meta.env.VITE_API_URL || '';

export const toast = (msg, type = 'ok') =>
    dispatchEvent(new CustomEvent('toast', {
        detail: { msg, type }
    }));

export async function api(url, method = 'GET', body) {
    const r = await fetch(`${API_BASE}/api/${url}`, {
        method,
        headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + sessionStorage.token
        },
        body: body && JSON.stringify(body)
    });

    const d = await r.json().catch(() => ({
        error: 'Server error'
    }));

    if (r.status === 401 && url !== 'login') {
        sessionStorage.clear();
        location.reload();
    }

    if (!r.ok) throw Error(d.error || 'Server error');

    return d;
}

export const save = (url, body, method = 'PUT') =>
    api(url, method, body).then(() => {
        toast('Saved');
        return true;
    }, e => {
        toast(e.message, 'error');
    });

export const formData = e => {
    e.preventDefault();
    return new FormData(e.target);
};