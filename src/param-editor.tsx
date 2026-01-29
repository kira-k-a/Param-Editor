import React from 'react';

export interface Param {
  id: number;
  name: string;
  type: 'string';
}

export interface ParamValue {
  paramId: number;
  value: string;
}

export interface Model {
  paramValues: ParamValue[];
  colors?: string[];
}

export interface Props {
  params: Param[];
  model: Model;
}

interface State {
  paramValuesMap: Record<number, string>;
}

export class ParamEditor extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);

    // Инициализация state из model.paramValues
    const paramValuesMap: Record<number, string> = {};
    props.model.paramValues.forEach(pv => {
      paramValuesMap[pv.paramId] = pv.value;
    });

    this.state = { paramValuesMap };
  }

  handleChange = (paramId: number, value: string) => {
    this.setState(prev => ({
      paramValuesMap: { ...prev.paramValuesMap, [paramId]: value },
    }));
  };

  // Возвращает актуальный Model с текущими значениями
  public getModel(): Model {
    const paramValues: ParamValue[] = this.props.params.map(param => ({
      paramId: param.id,
      value: this.state.paramValuesMap[param.id] || '',
    }));

    return { ...this.props.model, paramValues };
  }

  render() {
    return (
      <div>
        {this.props.params.map(param => {
          const inputId = `param-${param.id}`;
          return (
            <div key={param.id} style={{ marginBottom: '8px' }}>
              <label htmlFor={inputId} style={{ marginRight: '8px' }}>
                {param.name}:
              </label>
              <input
                id={inputId}
                type="text"
                value={this.state.paramValuesMap[param.id] || ''}
                onChange={e => this.handleChange(param.id, e.target.value)}
              />
            </div>
          );
        })}
      </div>
    );
  }
}
