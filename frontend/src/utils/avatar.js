export const MALE_AVATAR = '/avatars/male.jpg';
export const FEMALE_AVATAR = '/avatars/female.jpg';

/**
 * Returns the user's custom uploaded photo if present (excluding Google/Unsplash auto-defaults),
 * otherwise returns the appropriate gender-based illustration (Male or Female).
 */
export function getMemberAvatar(memberOrGender) {
  if (!memberOrGender) return MALE_AVATAR;

  if (typeof memberOrGender === 'string') {
    return memberOrGender.toLowerCase() === 'female' ? FEMALE_AVATAR : MALE_AVATAR;
  }

  const { photo, gender } = memberOrGender;
  const trimmed = typeof photo === 'string' ? photo.trim() : '';

  if (
    trimmed &&
    !trimmed.includes('lh3.googleusercontent.com') &&
    !trimmed.includes('photo-1534528741775')
  ) {
    return trimmed;
  }

  return gender && gender.toLowerCase() === 'female' ? FEMALE_AVATAR : MALE_AVATAR;
}

/**
 * Compresses an uploaded image file to a small (~20-35 KB) JPEG Base64 Data URL
 * so thousands of member profile photos can be stored directly inside MongoDB Atlas Free Tier (512 MB).
 */
export function compressImageToBase64(file, maxDimension = 280, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = (event) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        let { width, height } = img;
        if (width > height) {
          if (width > maxDimension) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          }
        } else {
          if (height > maxDimension) {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(compressedDataUrl);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });
}
