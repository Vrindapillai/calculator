// calculator.js

document.getElementById('billForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents the form from submitting normally

    // Get form values
    const customerId = document.getElementById('customerId').value;
    const customerName = document.getElementById('customerName').value;
    const unitsConsumed = parseInt(document.getElementById('unitsConsumed').value);
    const connectionType = document.querySelector('input[name="connectionType"]:checked').value;
    
    // Check for valid input
    if (isNaN(unitsConsumed) || unitsConsumed < 0) {
        document.getElementById('result').textContent = 'Please enter a valid number of units.';
        document.getElementById('result').classList.remove('hidden');
        return;
    }

    let totalBill = 0;
    let unitsRemaining = unitsConsumed;
    let rates;

    // Define rates based on connection type
    if (connectionType === 'house') {
        rates = {
            tier1: { limit: 10, rate: 5 },
            tier2: { limit: 90, rate: 10 },
            tier3: { limit: 100, rate: 30 },
            tier4: { limit: Infinity, rate: 80 }
        };
    } else { // commercial
        rates = {
            tier1: { limit: 10, rate: 10 },
            tier2: { limit: 90, rate: 20 },
            tier3: { limit: 100, rate: 60 },
            tier4: { limit: Infinity, rate: 100 }
        };
    }

    // Progressive calculation logic
    if (unitsRemaining > 0) {
        const consumedInTier1 = Math.min(unitsRemaining, rates.tier1.limit);
        totalBill += consumedInTier1 * rates.tier1.rate;
        unitsRemaining -= consumedInTier1;
    }

    if (unitsRemaining > 0) {
        const consumedInTier2 = Math.min(unitsRemaining, rates.tier2.limit);
        totalBill += consumedInTier2 * rates.tier2.rate;
        unitsRemaining -= consumedInTier2;
    }

    if (unitsRemaining > 0) {
        const consumedInTier3 = Math.min(unitsRemaining, rates.tier3.limit);
        totalBill += consumedInTier3 * rates.tier3.rate;
        unitsRemaining -= consumedInTier3;
    }

    if (unitsRemaining > 0) {
        totalBill += unitsRemaining * rates.tier4.rate;
    }
    
    // Display the result
    const resultElement = document.getElementById('result');
    resultElement.textContent = `Hello ${customerName}, your total electricity bill is Rs ${totalBill.toFixed(2)}.`;
    resultElement.classList.remove('hidden');
});