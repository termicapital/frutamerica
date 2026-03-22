# Frutamerica Raisins - Assets Reference

## Product & Process Images

### 1. Golden Raisins Quality Control
**Import Path:** `import goldenRaisinsQC from 'figma:asset/1b1d43a17f5d5eb93426dcf518f25430c40ad921.png'`
- **Description:** Worker performing quality inspection of golden raisins on processing tray
- **Use Case:** Quality control section, manufacturing process, behind-the-scenes

### 2. Industrial Drying Process
**Import Path:** `import dryingProcess from 'figma:asset/1ea208a0cec223b5bfb05f495bf475110d8013de.png'`
- **Description:** Large-scale industrial drying equipment with dark raisins on conveyor belts
- **Use Case:** Manufacturing capabilities, facility showcase, process transparency

### 3. Dark Seedless Raisins (Product Shot)
**Import Path:** `import darkRaisinsProduct from 'figma:asset/9d65a26c8222abb869c78eaf413f2030756afe99.png'`
- **Description:** Professional product photography of dark/black seedless raisins on white background
- **Use Case:** Product gallery, dark seedless raisins variety section, e-commerce

### 4. Mixed Red & Dark Raisins (Product Shot)
**Import Path:** `import mixedRedDarkRaisins from 'figma:asset/242ec1c3c2fcfdc5ef051554a847dad187d63cf1.png'`
- **Description:** Professional product photography of mixed red and dark raisins on white background
- **Use Case:** Product variety showcase, mixed selection offerings

### 5. Mixed Golden & Dark Raisins (Product Shot)
**Import Path:** `import mixedGoldenDarkRaisins from 'figma:asset/65d4162a170f311d5048000b96718eaa6841f9f4.png'`
- **Description:** Professional product photography of mixed golden and dark raisins on white background
- **Use Case:** Product variety showcase, variety comparison section

---

## Existing Assets

### Logo
**Import Path:** `import logo from "figma:asset/90cef3fb8cf2158db21ef557c3ca7feed5043926.png"`
- **Description:** Calbú Frutamerica company logo

### Existing Product Images
- `image_cb231292e9ef9cc9553100804b0bfbd8acd7cdb4` - Current product image 1
- `image_5a0aa2ecdf002265d22d8042937e835f0a3bb2e0` - Current product image 2

---

## Usage Example

```tsx
import goldenRaisinsQC from 'figma:asset/1b1d43a17f5d5eb93426dcf518f25430c40ad921.png';
import dryingProcess from 'figma:asset/1ea208a0cec223b5bfb05f495bf475110d8013de.png';
import darkRaisinsProduct from 'figma:asset/9d65a26c8222abb869c78eaf413f2030756afe99.png';
import mixedRedDarkRaisins from 'figma:asset/242ec1c3c2fcfdc5ef051554a847dad187d63cf1.png';
import mixedGoldenDarkRaisins from 'figma:asset/65d4162a170f311d5048000b96718eaa6841f9f4.png';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

// In your component
<ImageWithFallback 
  src={goldenRaisinsQC} 
  alt="Golden raisins quality control process" 
  className="w-full h-auto rounded-lg"
/>
```
