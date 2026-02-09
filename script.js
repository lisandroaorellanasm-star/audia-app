import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

// Supabase Configuration
const supabaseUrl = 'https://mwhrpexrzrbxsjqstzas.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im13aHJwZXhyenJieHNqcXN0emFzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA2MjE4NzQsImV4cCI6MjA4NjE5Nzg3NH0.uYzKvj22csp6DYaRxZD5KFqdWzfIJfeKfqnGR6I4Mwc'
const supabase = createClient(supabaseUrl, supabaseKey)

console.log('AudiA App Loaded with Supabase');

// Handle Checkout
window.handleCheckout = async () => {
    const btn = document.querySelector('.btn-cta');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    btn.disabled = true;

    try {
        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Save signup to Supabase
        const { data, error } = await supabase
            .from('signups')
            .insert([
                {
                    email: 'user_' + Math.floor(Math.random() * 1000) + '@example.com',
                    plan: 'pro_monthly'
                },
            ])
            .select();

        if (error) throw error;

        console.log('Signup saved:', data);
        alert('Payment Successful! Welcome to AudiA.\\n(Saved to Supabase)');

        btn.innerHTML = '<i class="fas fa-check"></i> Success';
        btn.style.backgroundColor = '#00e676';

    } catch (err) {
        console.error('Checkout Error:', err);
        alert('Error processing signup: ' + err.message);
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
};
