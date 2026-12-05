export async function getJSONData(retrieveScript: string, cacheExpiry: number | false = 600, debug: boolean = true) {
    try {
        const response: Response = await fetch(retrieveScript, { next: { revalidate: cacheExpiry } });
        const data: any = await response.json();
        return data;
    } catch (error: any) {
        console.log(`>>> FETCH ERROR: ${error.message}`);
        if (debug) throw error;
        return null;
    }
}

export async function sendJSONData(sendURL: string, sendJSON: any, requestType: string = "POST", debug: boolean = false) {
    try {
        const response: Response = await fetch(sendURL, {
            method: requestType,
            headers: { "content-type": "application/json" },
            body: JSON.stringify(sendJSON),
            cache: 'no-store'
        });
        if (!response.ok) throw new Error();
        const responseData: any = await response.json();
        return { data: responseData, status: response.status };
    } catch (error: any) {
        console.log(`>>> FETCH ERROR: ${error.message}`);
        if (debug) throw error;
        return null;
    }
}

export async function sendFormData(sendURL: string, formData: FormData, requestType: string = "POST", debug: boolean = false) {
    try {
        const response: Response = await fetch(sendURL, {
            method: requestType,
            body: formData,
            cache: 'no-store'
        });
        const responseData: any = await response.json();
        return { data: responseData, status: response.status };
    } catch (error: any) {
        console.log(`>>> FETCH ERROR: ${error.message}`);
        if (debug) throw error;
        return null;
    }
}