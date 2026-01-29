
import React, { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

interface Props {
  children?: ReactNode;
  name: string;
}

interface State {
  hasError: boolean;
}

/**
 * SectionErrorBoundary handles runtime exceptions in specific UI modules.
 * Explicitly extending React.Component with Props and State generics 
 * ensures that 'this.props' and 'this.state' are correctly recognized by TypeScript.
 */
export class SectionErrorBoundary extends React.Component<Props, State> {
  // Initialize state in constructor to ensure correct type inheritance and avoid property shadowing issues
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false
    };
  }

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  // Lifecycle method with proper property access
  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Access name property via this.props which is inherited from React.Component
    const { name } = this.props;
    console.error(`Mainframe Exception in module [${name}]:`, error, errorInfo);
  }

  public render() {
    // Correctly access current state and props using 'this' keyword within class component
    const { hasError } = this.state;
    const { name, children } = this.props;

    if (hasError) {
      return (
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="bg-[#0A0A0C] border border-red-500/30 rounded-3xl p-10 text-center relative overflow-hidden group">
            {/* Top Red Glow Line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500/50 via-red-500 to-red-500/50"></div>
            
            <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center border border-red-500/20 mx-auto mb-6 shadow-[0_0_30px_rgba(239,68,68,0.1)]">
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>

            <h2 className="text-2xl font-display font-bold text-white mb-3 tracking-tight">
              Module [ {name.toUpperCase()} ] Terminated
            </h2>
            
            <p className="text-gray-500 text-sm font-mono mb-8 max-w-md mx-auto leading-relaxed">
              A critical exception was caught in the {name} subsystem. 
              The mainframe has isolated the error to prevent total system collapse.
            </p>

            <button 
              onClick={() => window.location.reload()}
              className="px-8 py-3.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl border border-red-500/20 transition-all flex items-center gap-2 text-xs font-mono uppercase tracking-widest mx-auto hover:shadow-[0_0_20px_rgba(239,68,68,0.2)] active:scale-95"
            >
              <RefreshCcw className="w-4 h-4" />
              Reset Terminal
            </button>

            {/* Matrix-like glitch decoration */}
            <div className="absolute bottom-2 right-4 text-[10px] font-mono text-red-500/20 pointer-events-none select-none">
              ERR_MOD_ISOLATION_0x{Math.floor(Math.random() * 10000).toString(16).toUpperCase()}
            </div>
          </div>
        </div>
      );
    }

    return children;
  }
}
