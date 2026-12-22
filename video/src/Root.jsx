import {Composition} from 'remotion';
import {Main} from './Main.jsx';

export const Root = () => (
  <Composition id="Main" component={Main} fps={30} width={1920} height={1080}
    defaultProps={{scenes: [], duration: 5}}
    calculateMetadata={({props}) => ({...(props.format === 'short' ? {width: 1080, height: 1920} : {}), durationInFrames: Math.max(30, Math.ceil(props.duration * 30))})}/>
);
