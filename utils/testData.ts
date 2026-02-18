import * as fs from 'fs';
import * as path from 'path';

export function loadEmployeeData() {
    const dataPath = path.resolve(__dirname, '../data/employeeData.json');
    const rawData = fs.readFileSync(dataPath, 'utf-8');
    return JSON.parse(rawData);
}
