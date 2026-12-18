export async function openVerifiedResume(resumePath: string): Promise<'opened' | 'missing'> {
  try {
    const res = await fetch(resumePath, { method: 'HEAD' });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.toLowerCase().includes('application/pdf')) {
      window.open(resumePath, '_blank', 'noopener,noreferrer');
      return 'opened';
    }
    return 'missing';
  } catch {
    return 'missing';
  }
}
