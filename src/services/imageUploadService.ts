/**
 * Service to handle image uploads to ImageKit.io
 */
export const uploadImage = async (file: File): Promise<string> => {
  try {
    // 1. Get Authentication Parameters from our server
    const authRes = await fetch('/api/imagekit-auth');
    if (!authRes.ok) {
      throw new Error('Failed to fetch ImageKit auth parameters');
    }
    const authData = await authRes.json();

    // 2. Prepare Upload Data
    const formData = new FormData();
    formData.append('file', file);
    formData.append('fileName', file.name);
    // Securely handle public keys (using VITE_ prefix for client access)
    const publicKey = (import.meta as any).env.VITE_IMAGEKIT_PUBLIC_KEY || 'public_Ff2UC4/WStzrL+gfTrVtTveFkYs=';
    formData.append('publicKey', publicKey);
    formData.append('signature', authData.signature);
    formData.append('expire', authData.expire);
    formData.append('token', authData.token);
    formData.append('useUniqueFileName', 'true'); // Requirement: avoid conflicts
    formData.append('isPrivateFile', 'false'); // Requirement: public file

    // 3. Perform Upload
    const uploadRes = await fetch('https://upload.imagekit.io/api/v1/files/upload', {
      method: 'POST',
      body: formData,
    });

    if (!uploadRes.ok) {
      const errorData = await uploadRes.json();
      throw new Error(errorData.message || 'ImageKit upload failed');
    }

    const uploadData = await uploadRes.json();
    if (!uploadData.url) {
      throw new Error('No URL returned from ImageKit');
    }

    return `${uploadData.url}?tr=w-600,h-600`;

  } catch (error) {
    console.error('ImageKit upload service error:', error);
    throw error;
  }
};
