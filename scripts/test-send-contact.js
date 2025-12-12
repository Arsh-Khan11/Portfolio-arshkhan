// Node test script to POST a contact to the send-contact function
// Usage: node scripts/test-send-contact.js https://<project>.functions.supabase.co "Name" "email@example.com" "Hello"

const [,, FUNCTION_BASE, NAME='Test User', EMAIL='me@example.com', MESSAGE='Hello from Node test'] = process.argv;

if (!FUNCTION_BASE) {
  console.error('Usage: node scripts/test-send-contact.js <function_base_url> [name] [email] [message]');
  process.exit(1);
}

(async () => {
  try {
    const res = await fetch(`${FUNCTION_BASE.replace(/\/$/, '')}/send-contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: NAME, email: EMAIL, message: MESSAGE }),
    });

    const text = await res.text();
    console.log('Status:', res.status);
    try { console.log(JSON.stringify(JSON.parse(text), null, 2)); } catch { console.log(text); }
  } catch (err) {
    console.error('Error calling function:', err);
  }
})();
