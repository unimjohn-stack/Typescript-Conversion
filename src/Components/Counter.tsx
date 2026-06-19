import {Component} from 'react'

// Define Interface Props
interface CounterProps {}

// Define structure of the state
interface CounterState {
    count: number;
}

// Pass Props and state interfaces to a component.
class Counter extends Component<CounterProps, CounterState> {
    // initialize state
    state: CounterState = {
        count: 0,
    };
//  create increment method
    increment = (): void => {
        this.setState({
            count: this.state.count + 1,
        })
    }

// Render UI
render() {
    return (
        <div>
            <p>Count: {this.state.count}</p>
            <button onClick={this.increment}>Increment</button>
        </div>
     );
    }
}

// Export the component
export default Counter;