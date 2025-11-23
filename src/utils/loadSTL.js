function isBinarySTL(buffer) {
  const header = new Uint8Array(buffer, 0, 5);
  const headerString = String.fromCharCode.apply(null, header);
  return headerString !== 'solid';
}

function parseBinarySTL(buffer) {
  const view = new DataView(buffer);
  const triangleCount = view.getUint32(80, true);
  const vertices = [];
  const normals = [];

  for (let i = 0; i < triangleCount; i++) {
    const offset = 84 + i * 50;
    const nx = view.getFloat32(offset, true);
    const ny = view.getFloat32(offset + 4, true);
    const nz = view.getFloat32(offset + 8, true);

    for (let j = 0; j < 3; j++) {
      const vOffset = offset + 12 + j * 12;
      vertices.push(
        view.getFloat32(vOffset, true),
        view.getFloat32(vOffset + 4, true),
        view.getFloat32(vOffset + 8, true)
      );
      normals.push(nx, ny, nz);
    }
  }

  return { vertices, normals };
}

function parseASCIISTL(buffer) {
  const text = new TextDecoder().decode(buffer);
  const vertices = [];
  const normals = [];

  const normalRegex = /facet normal\s+([\d.e+-]+)\s+([\d.e+-]+)\s+([\d.e+-]+)/gi;
  const vertexRegex = /vertex\s+([\d.e+-]+)\s+([\d.e+-]+)\s+([\d.e+-]+)/gi;

  const normalMatches = [...text.matchAll(normalRegex)];
  const vertexMatches = [...text.matchAll(vertexRegex)];

  vertexMatches.forEach((match, index) => {
    vertices.push(
      parseFloat(match[1]),
      parseFloat(match[2]),
      parseFloat(match[3])
    );

    const normalIndex = Math.floor(index / 3);
    if (normalMatches[normalIndex]) {
      normals.push(
        parseFloat(normalMatches[normalIndex][1]),
        parseFloat(normalMatches[normalIndex][2]),
        parseFloat(normalMatches[normalIndex][3])
      );
    }
  });

  return { vertices, normals };
}

export async function loadSTL(file) {
  if (!file) {
    throw new Error('No file provided');
  }

  if (!file.name.toLowerCase().endsWith('.stl')) {
    throw new Error('File must be in STL format');
  }

  const buffer = await file.arrayBuffer();

  if (isBinarySTL(buffer)) {
    return parseBinarySTL(buffer);
  }
  
  return parseASCIISTL(buffer);
}