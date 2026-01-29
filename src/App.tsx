import React, { useRef } from 'react';
import { ParamEditor, Param, Model } from './param-editor';

const params: Param[] = [
  { id: 1, name: 'Назначение', type: 'string' },
  { id: 2, name: 'Длина', type: 'string' },
];

const model: Model = {
  paramValues: [
    { paramId: 1, value: 'повседневное' },
    { paramId: 2, value: 'макси' },
  ],
};

export default function App() {
  const editorRef = useRef<ParamEditor>(null);

  const handleGetModel = () => {
    const currentModel = editorRef.current?.getModel();
    alert(JSON.stringify(currentModel, null, 2));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Редактор параметров</h1>
      <ParamEditor ref={editorRef} params={params} model={model} />
      <button onClick={handleGetModel} style={{ marginTop: '10px' }}>
        Получить модель
      </button>
    </div>
  );
}
