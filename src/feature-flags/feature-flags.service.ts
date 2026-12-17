import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class FeatureFlagsService {
  constructor(
    @Inject(FEATURE_FLAGS) private readonly flags: Record<string,boolean>,
  ) { }
  isEnabled(flags: string): boolean{
    return this.flags[flags] ?? false;
  }
}
