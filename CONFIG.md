# 🔧 Configuration & Advanced Customization Guide

## System Configuration

### Browser Requirements
```
Minimum:
- Chrome/Edge 60+
- Firefox 55+
- Safari 12+
- Any modern browser with ES6 support

Recommended:
- Chrome/Edge Latest
- RAM: 4GB+
- Display: 1366x768+
```

### Dependencies
All dependencies are CDN-based (no installation needed):
```html
<!-- Chart.js for visualization -->
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

<!-- PapaParse for CSV parsing -->
<script src="https://cdn.jsdelivr.net/npm/papaparse@5.4.1/papaparse.min.js"></script>
```

---

## 🎨 Customizing Color Theme

### Current Theme Colors
Located in `index.html` CSS variables section:

```css
:root {
    --primary: #0a1c2e;      /* Dark blue background */
    --secondary: #1a3a52;    /* Secondary blue */
    --accent: #0397ab;       /* Cyan accent */
    --success: #0abb8f;      /* Green success */
    --warning: #ff9500;      /* Orange warning */
    --danger: #e94560;       /* Red danger */
    --light: #f0f5f9;        /* Light text */
    --text: #c0c6cc;         /* Default text */
}
```

### Creating Custom Themes

#### Theme 1: Dark Purple (Nighttime)
```css
:root {
    --primary: #1a0033;
    --secondary: #330066;
    --accent: #9933ff;
    --success: #66ff00;
    --warning: #ffaa00;
    --danger: #ff3366;
    --light: #f0f5f9;
    --text: #ccbbff;
}
```

#### Theme 2: Modern Light
```css
:root {
    --primary: #ffffff;
    --secondary: #f5f5f5;
    --accent: #0066cc;
    --success: #00aa44;
    --warning: #ff9900;
    --danger: #dd0000;
    --light: #000000;
    --text: #333333;
}
```

#### Theme 3: League of Legends Gold
```css
:root {
    --primary: #0a1428;
    --secondary: #111d2a;
    --accent: #c89b3c;      /* LoL Gold */
    --success: #78b667;     /* Green */
    --warning: #f0ad4e;     /* LoL Orange */
    --danger: #c1302b;
    --light: #f0e6d2;
    --text: #a09b8c;
}
```

### Implementing Custom Theme
Edit the `:root` CSS section at the top of `index.html`:

```html
<style>
    * { ... }
    
    :root {
        /* CUSTOMIZE THESE */
        --primary: #0a1c2e;
        --secondary: #1a3a52;
        --accent: #0397ab;
        /* ... rest of colors */
    }
    
    /* Rest stays the same */
</style>
```

---

## 📊 Customizing Data Analysis

### Adding New Metrics

#### Step 1: Identify the column in CSV
Example: `blueTotalGold` is a valid column name

#### Step 2: Create calculation function in `app.js`
```javascript
function calculateMetricWinRate() {
    const metricThresholds = [
        { range: 'Low (0-5000)', min: 0, max: 5000 },
        { range: 'Medium (5001-10000)', min: 5001, max: 10000 },
        { range: 'High (10001+)', min: 10001, max: 999999 }
    ];

    return metricThresholds.map(threshold => {
        const matchesInRange = filteredData.filter(m => {
            const value = m.blueTotalGold || 0;
            return value >= threshold.min && value <= threshold.max;
        });
        
        if (matchesInRange.length === 0) return { range: threshold.range, winRate: 0 };
        
        const wins = matchesInRange.filter(m => m.blueWins === 1).length;
        return { 
            range: threshold.range, 
            winRate: (wins / matchesInRange.length * 100)
        };
    });
}
```

#### Step 3: Create chart
```javascript
function updateMyCustomChart() {
    const data = calculateMetricWinRate();
    const ctx = document.getElementById('customChartId').getContext('2d');
    
    if (charts.custom) charts.custom.destroy();
    
    charts.custom = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: data.map(d => d.range),
            datasets: [{
                label: 'Win Rate (%)',
                data: data.map(d => d.winRate),
                backgroundColor: 'rgba(3, 151, 171, 0.7)',
                borderColor: 'rgba(3, 151, 171, 1)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { 
                    beginAtZero: true, 
                    max: 100 
                }
            }
        }
    });
}
```

#### Step 4: Add to HTML
```html
<div class="card">
    <h2>📊 Custom Metric Chart</h2>
    <div class="chart-container">
        <canvas id="customChartId"></canvas>
    </div>
</div>
```

#### Step 5: Call update function
Add to `updateAllVisualizations()`:
```javascript
function updateAllVisualizations() {
    // ... existing calls
    updateMyCustomChart();  // Add this line
}
```

---

## 🔄 Modifying Feature Importance

### Current Features
Located in `app.js` - `updateFeatureImportance()` function

### Adding New Features
```javascript
const features = [
    {
        name: 'Your New Feature',
        getScore: (m) => (m.yourCSVColumn || 0) / maxValue,
        getImpact: () => calculateFeatureWinCorrelation('yourCSVColumn')
    },
    // ... existing features
];
```

### Example: Add "Total Assists"
```javascript
{
    name: 'Total Assists',
    getScore: (m) => (m.blueAssists || 0) / 20,
    getImpact: () => calculateFeatureWinCorrelation('blueAssists')
}
```

---

## 🎯 Modifying Filter Options

### Current Filters Location
`index.html` - Filter group section

### Add New Filter Type
```html
<div class="filter-item">
    <label>Minimum Tower Destruction</label>
    <input type="number" id="minTowers" value="0" min="0" max="5">
</div>
```

### Update Filter Logic
In `app.js` - `applyFilters()` function:

```javascript
function applyFilters() {
    const minGoldDiff = parseFloat(document.getElementById('minGoldDiff').value) || 0;
    const minKills = parseFloat(document.getElementById('minKills').value) || 0;
    const minTowers = parseFloat(document.getElementById('minTowers').value) || 0;  // ADD THIS
    const analysisType = document.getElementById('analysisType').value;

    filteredData = allData.filter(match => {
        const goldDiff = Math.abs(match.blueGoldDiff || 0);
        const blueKills = match.blueKills || 0;
        const towers = match.blueTowersDestroyed || 0;  // ADD THIS

        if (minGoldDiff > 0 && goldDiff < minGoldDiff) return false;
        if (minKills > 0 && blueKills < minKills) return false;
        if (minTowers > 0 && towers < minTowers) return false;  // ADD THIS

        if (analysisType === 'closegame' && Math.abs(match.blueGoldDiff || 0) > 2000) return false;
        if (analysisType === 'stomped' && Math.abs(match.blueGoldDiff || 0) <= 2000) return false;

        return true;
    });

    updateAllVisualizations();
}
```

---

## 📈 Performance Optimization

### For Large Datasets (>50,000 matches)

#### 1. Limit Data Shown
```javascript
const displayLimit = 1000;
const displayData = filteredData.slice(0, displayLimit);
```

#### 2. Increase Chart Update Delay
```javascript
// Add debounce to filter updates
function applyFilters() {
    clearTimeout(filterTimeout);
    filterTimeout = setTimeout(() => {
        // ... filter logic
        updateAllVisualizations();
    }, 300); // Wait 300ms after user stops typing
}
```

#### 3. Lazy Load Charts
```javascript
// Only create charts when user scrolls to them
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !charts.gold) {
            updateGoldChart();
        }
    });
});

observer.observe(document.getElementById('goldChart').parentElement);
```

---

## 🔐 Data Security

### CSV File Handling
- All data processing happens in **browser** (client-side)
- No data sent to external servers
- No cookies or tracking
- Safe for offline use

### For Self-Hosting
```bash
# Python simple server
python -m http.server 8000

# Node.js http-server
npx http-server

# Using Python with CORS headers
python -m http.server --bind 127.0.0.1 8000
```

---

## 🌐 Deploying to Web

### Option 1: GitHub Pages
```bash
# Push to GitHub repository
git add .
git commit -m "LoL Prediction Dashboard"
git push

# Enable GitHub Pages in settings
# URL: https://yourusername.github.io/repo-name
```

### Option 2: Netlify
```bash
# Drag and drop folder to netlify.com
# Or use CLI:
npm install -g netlify-cli
netlify deploy --dir=.
```

### Option 3: Vercel
```bash
npm install -g vercel
vercel
```

### Option 4: Traditional Hosting
```bash
# FTP upload all files to server
# Ensure CSV is accessible
# Visit yoursite.com/index.html
```

---

## 📊 Integrating with Python Backend

### Creating API Endpoint
```python
from flask import Flask, jsonify
import pandas as pd

app = Flask(__name__)
df = pd.read_csv('high_diamond_ranked_10min.csv')

@app.route('/api/stats')
def get_stats():
    return jsonify({
        'total_matches': len(df),
        'blue_win_rate': (df['blueWins'] == 1).sum() / len(df) * 100,
        'avg_gold_diff': df['blueGoldDiff'].mean()
    })

if __name__ == '__main__':
    app.run(debug=True)
```

### Fetching from Frontend
```javascript
async function loadStatsFromAPI() {
    try {
        const response = await fetch('http://localhost:5000/api/stats');
        const data = await response.json();
        // Update with API data
    } catch (error) {
        console.error('API Error:', error);
    }
}
```

---

## 🚀 Advanced Features Implementation

### Feature 1: Match Search
```javascript
function searchMatches(gameId) {
    return allData.find(m => m.gameId.toString() === gameId);
}

// Add to HTML
<input type="text" id="searchId" placeholder="Enter Game ID">
<button onclick="handleSearch()">Search</button>
```

### Feature 2: Export Data
```javascript
function exportToCSV() {
    const csv = Papa.unparse(filteredData);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'matches.csv';
    a.click();
}
```

### Feature 3: Local Storage Presets
```javascript
function saveFilterPreset(name) {
    const preset = {
        minGoldDiff: document.getElementById('minGoldDiff').value,
        minKills: document.getElementById('minKills').value,
        analysisType: document.getElementById('analysisType').value
    };
    localStorage.setItem('preset_' + name, JSON.stringify(preset));
}

function loadFilterPreset(name) {
    const preset = JSON.parse(localStorage.getItem('preset_' + name));
    if (preset) {
        document.getElementById('minGoldDiff').value = preset.minGoldDiff;
        document.getElementById('minKills').value = preset.minKills;
        document.getElementById('analysisType').value = preset.analysisType;
        applyFilters();
    }
}
```

---

## 🐛 Debugging Tips

### Check Browser Console
```javascript
// Log filtered data
console.log('Filtered matches:', filteredData);

// Check chart data
console.log('Chart data:', charts.gold.data);

// Monitor updates
console.log('Updated at:', new Date());
```

### Enable Debug Mode
Add to top of `app.js`:
```javascript
const DEBUG = true;

function debug(message, data = null) {
    if (DEBUG) {
        console.log(`[DEBUG] ${message}`, data || '');
    }
}

// Use in functions:
debug('Loaded data', allData.length);
```

### Performance Monitoring
```javascript
console.time('Data Load');
// ... loading code
console.timeEnd('Data Load');

console.time('Charts Render');
// ... chart code
console.timeEnd('Charts Render');
```

---

## 📚 Additional Resources

### Modifying Chart.js
- [Chart.js Documentation](https://www.chartjs.org/docs/latest/)
- [Chart Types Available](https://www.chartjs.org/docs/latest/charts/)
- [Color Options](https://www.chartjs.org/docs/latest/general/colors.html)

### CSS Customization
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- [CSS Variables](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)

### JavaScript Enhancement
- [Async/Await](https://javascript.info/async-await)
- [Array Methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [Event Listeners](https://developer.mozilla.org/en-US/docs/Web/API/EventListener)

---

## ✅ Checklist for Common Customizations

- [ ] Changed color theme
- [ ] Added custom metric
- [ ] Modified filters
- [ ] Created new chart
- [ ] Deployed to web
- [ ] Integrated backend API
- [ ] Added search function
- [ ] Implemented export
- [ ] Tested in multiple browsers
- [ ] Optimized for mobile

---

**Happy Customizing! 🎨**
