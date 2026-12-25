import {Composition} from 'remotion';
import {Main} from './Main.jsx';
import {Show} from './show/Show.jsx';
import {Tale} from './show/Tale.jsx';

const Any = props => props.format === 'show' ? <Show {...props}/> : props.format === 'tale' ? <Tale {...props}/> : <Main {...props}/>;

export const Root = () => (
  <Composition id="Main" component={Any} fps={30} width={1920} height={1080}
    defaultProps={{scenes: [], duration: 5}}
    calculateMetadata={({props}) => ({...(['short', 'show'].includes(props.format) ? {width: 1080, height: 1920} : {}), durationInFrames: Math.max(30, Math.ceil(props.duration * 30))})}/>
);
