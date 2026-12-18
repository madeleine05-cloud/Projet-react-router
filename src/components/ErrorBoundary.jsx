import { Component } from "react";

export class ErrorBoundary extends Component{
    state = { erreur: null };

    static getDerivedStateFromError(erreur){
        return{erreur};
    }

    componentDidCatch(erreur, info){
        console.error('Erreur capturée par ErrorBoundary:', erreur, info.componentStack );
    }

    reinitialiser = () => this.setState({ erreur: null});
    
    render(){
        if (this.state.erreur){
            return this.props.fallback(this.state.erreur, this.reinitialiser);
        }
        return this.props.children;
    }
}