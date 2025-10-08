const fs = require('fs').promises;
const path = require('path');

const DATA_DIR = path.join(__dirname, '../data');

const ensureDataDir = async () => {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
};

const readJsonFile = async (filename) => {
  try {
    await ensureDataDir();
    const filePath = path.join(DATA_DIR, filename);
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch {
    return [];
  }
};

const writeJsonFile = async (filename, data) => {
  try {
    await ensureDataDir();
    const filePath = path.join(DATA_DIR, filename);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing file:', error);
    return false;
  }
};

const appendToJsonFile = async (filename, newData) => {
  try {
    const existing = await readJsonFile(filename);
    const dataWithId = {
      id: Date.now(),
      ...newData,
      createdAt: new Date().toISOString()
    };
    existing.push(dataWithId);
    await writeJsonFile(filename, existing);
    return dataWithId;
  } catch (error) {
    console.error('Error appending to file:', error);
    return null;
  }
};

// จำนวนข้อมูลในแต่ละไฟล์
const getFileStats = async () => {
  const [contacts, feedback] = await Promise.all([
    readJsonFile('contacts.json'),
    readJsonFile('feedback.json')
  ]);
  return {
    contacts: contacts.length,
    feedback: feedback.length
  };
};

module.exports = {
  readJsonFile,
  writeJsonFile,
  appendToJsonFile,
  getFileStats
};
