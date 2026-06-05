import {Composition} from 'remotion';
import {Scene01DeepSpaceVisitor} from './Scene01';
import {Scene01DeepSpace3DPrevis} from './Scene01Previs3D';
import {Scene01DeepSpaceThreePrevis} from './Scene01Three';

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="Scene01DeepSpaceVisitor"
        component={Scene01DeepSpaceVisitor}
        durationInFrames={240}
        fps={24}
        width={1080}
        height={1920}
      />
      <Composition
        id="Scene01DeepSpace3DPrevis"
        component={Scene01DeepSpace3DPrevis}
        durationInFrames={240}
        fps={24}
        width={1080}
        height={1920}
      />
      <Composition
        id="Scene01DeepSpaceThreePrevis"
        component={Scene01DeepSpaceThreePrevis}
        durationInFrames={240}
        fps={24}
        width={1080}
        height={1920}
      />
    </>
  );
};
