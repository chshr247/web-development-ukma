const csv = `name,age,group
Олена,19,ІПЗ-1
Іван,20,ІПЗ-2
"Ма,рія",19,ІПЗ-1`;

function splitString(row, delimiter = ',') {
  const result = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < row.length; i++) {
    const char = row[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === delimiter && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }  
  }
  result.push(current.trim());
  return result;
}

function parseHeader(header, delimiter = ',') {
  return splitString(header, delimiter);
}

function parseRow(row, headers, delimiter = ',') {
  const values = splitString(row, delimiter);
  const result = {};
  headers.forEach((header, index) => {
      if (values[index] !== undefined) {
        result[header] = values[index];
      }
      else {        
        result[header] = '';
      }
  });
  return result;
}

function parseCSV(csv, delimiter = ',') {
  if (csv.trim() === '') {
    return [];
  }

  const lines = csv.split('\n').filter(line => line.trim() !== '');
  const headers = parseHeader(lines[0], delimiter);
  const result = [];

  if (lines.length === 0) {
    return [];
  }

  if(lines.length === 1) {
    return [];
  }

  for (let i = 1; i < lines.length; i++) {
    const row = parseRow(lines[i], headers, delimiter);
    result.push(row);
  }

  return result;
}


console.log(parseCSV(csv));